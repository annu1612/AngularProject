import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { User, LoginRequest, SignupRequest, AuthResponse } from '../models/user.model';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSignal = signal<User | null>(null);
  private isAuthenticatedSignal = signal<boolean>(false);

  currentUser = this.currentUserSignal.asReadonly();
  isAuthenticated = this.isAuthenticatedSignal.asReadonly();

  constructor(
    private storageService: StorageService,
    private router: Router
  ) {
    this.checkAuthStatus();
  }

  private checkAuthStatus(): void {
    const user = this.storageService.getCurrentUser();
    const token = this.storageService.getAuthToken();
    
    if (user && token) {
      this.currentUserSignal.set(user);
      this.isAuthenticatedSignal.set(true);
    }
  }

  signup(signupData: SignupRequest): { success: boolean; message: string; user?: User } {
    const users = this.storageService.getUsers();
    
    // Check if user already exists
    const existingUser = users.find((u: User) => u.email === signupData.email);
    if (existingUser) {
      return { success: false, message: 'User with this email already exists' };
    }

    // Create new user
    const newUser: User = {
      id: this.generateId(),
      email: signupData.email,
      firstName: signupData.firstName,
      lastName: signupData.lastName,
      phoneNumber: signupData.phoneNumber,
      role: signupData.role,
      createdAt: new Date()
    };

    // Store password separately (in real app, this would be hashed)
    const userWithPassword = { ...newUser, password: signupData.password };
    users.push(userWithPassword);
    this.storageService.saveUsers(users);

    return { success: true, message: 'Registration successful', user: newUser };
  }

  login(loginData: LoginRequest): { success: boolean; message: string; user?: User; token?: string } {
    const users = this.storageService.getUsers();
    
    const user = users.find((u: any) => 
      u.email === loginData.email && u.password === loginData.password
    );

    if (!user) {
      return { success: false, message: 'Invalid email or password' };
    }

    // Generate mock token
    const token = this.generateToken();
    
    // Remove password before storing
    const { password, ...userWithoutPassword } = user;
    
    this.storageService.setCurrentUser(userWithoutPassword);
    this.storageService.setAuthToken(token);
    
    this.currentUserSignal.set(userWithoutPassword);
    this.isAuthenticatedSignal.set(true);

    return { success: true, message: 'Login successful', user: userWithoutPassword, token };
  }

  logout(): void {
    this.storageService.clearAuth();
    this.currentUserSignal.set(null);
    this.isAuthenticatedSignal.set(false);
    this.router.navigate(['/login']);
  }

  getCurrentUserId(): string | null {
    const user = this.currentUserSignal();
    return user ? user.id : null;
  }

  getCurrentUserName(): string {
    const user = this.currentUserSignal();
    return user ? `${user.firstName} ${user.lastName}` : 'Guest';
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  private generateToken(): string {
    return 'token_' + Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
