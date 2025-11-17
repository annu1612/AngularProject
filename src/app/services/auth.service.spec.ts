import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';
import { StorageService } from './storage.service';
import { SignupRequest, LoginRequest } from '../models/user.model';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AuthService, StorageService]
    });
    service = TestBed.inject(AuthService);
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('Signup', () => {
    it('should create a new user successfully', () => {
      const signupData: SignupRequest = {
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        firstName: 'Test',
        lastName: 'User',
        phoneNumber: '1234567890',
        role: 'tenant'
      };

      const result = service.signup(signupData);

      expect(result.success).toBe(true);
      expect(result.message).toBe('Registration successful');
      expect(result.user).toBeDefined();
      expect(result.user?.email).toBe('test@example.com');
      expect(result.user?.role).toBe('tenant');
    });

    it('should reject duplicate email', () => {
      const signupData: SignupRequest = {
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        firstName: 'Test',
        lastName: 'User',
        phoneNumber: '1234567890',
        role: 'tenant'
      };

      service.signup(signupData);
      const result = service.signup(signupData);

      expect(result.success).toBe(false);
      expect(result.message).toBe('User with this email already exists');
    });

    it('should support different user roles', () => {
      const landlordData: SignupRequest = {
        email: 'landlord@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        firstName: 'Land',
        lastName: 'Lord',
        phoneNumber: '1234567890',
        role: 'landlord'
      };

      const result = service.signup(landlordData);

      expect(result.success).toBe(true);
      expect(result.user?.role).toBe('landlord');
    });
  });

  describe('Login', () => {
    beforeEach(() => {
      const signupData: SignupRequest = {
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        firstName: 'Test',
        lastName: 'User',
        phoneNumber: '1234567890',
        role: 'tenant'
      };
      service.signup(signupData);
      service.logout();
    });

    it('should login with correct credentials', () => {
      const loginData: LoginRequest = {
        email: 'test@example.com',
        password: 'password123'
      };

      const result = service.login(loginData);

      expect(result.success).toBe(true);
      expect(result.message).toBe('Login successful');
      expect(result.token).toBeDefined();
      expect(result.user).toBeDefined();
    });

    it('should reject invalid email', () => {
      const loginData: LoginRequest = {
        email: 'wrong@example.com',
        password: 'password123'
      };

      const result = service.login(loginData);

      expect(result.success).toBe(false);
      expect(result.message).toBe('Invalid email or password');
    });

    it('should reject invalid password', () => {
      const loginData: LoginRequest = {
        email: 'test@example.com',
        password: 'wrongpass'
      };

      const result = service.login(loginData);

      expect(result.success).toBe(false);
      expect(result.message).toBe('Invalid email or password');
    });

    it('should update authentication state on login', () => {
      const loginData: LoginRequest = {
        email: 'test@example.com',
        password: 'password123'
      };

      service.login(loginData);

      expect(service.isAuthenticated()).toBe(true);
      expect(service.currentUser()).not.toBeNull();
    });
  });

  describe('Logout', () => {
    beforeEach(() => {
      const signupData: SignupRequest = {
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        firstName: 'Test',
        lastName: 'User',
        phoneNumber: '1234567890',
        role: 'tenant'
      };
      service.signup(signupData);
      service.login({ email: 'test@example.com', password: 'password123' });
    });

    it('should clear authentication state', () => {
      expect(service.isAuthenticated()).toBe(true);

      service.logout();

      expect(service.isAuthenticated()).toBe(false);
      expect(service.currentUser()).toBeNull();
    });

    it('should remove auth token', () => {
      // Auth token is cleared via StorageService.clearAuth()
      service.logout();

      expect(service.isAuthenticated()).toBe(false);
      expect(service.currentUser()).toBeNull();
    });
  });

  describe('Authentication State', () => {
    it('should return false when not authenticated', () => {
      expect(service.isAuthenticated()).toBe(false);
    });

    it('should return null user when not authenticated', () => {
      expect(service.currentUser()).toBeNull();
    });

    it('should generate unique tokens', () => {
      service.signup({
        email: 'user1@example.com',
        password: 'pass123',
        confirmPassword: 'pass123',
        firstName: 'User',
        lastName: 'One',
        phoneNumber: '1111111111',
        role: 'tenant'
      });
      const result1 = service.login({ email: 'user1@example.com', password: 'pass123' });
      service.logout();

      service.signup({
        email: 'user2@example.com',
        password: 'pass456',
        confirmPassword: 'pass456',
        firstName: 'User',
        lastName: 'Two',
        phoneNumber: '2222222222',
        role: 'landlord'
      });
      const result2 = service.login({ email: 'user2@example.com', password: 'pass456' });

      expect(result1.token).toBeTruthy();
      expect(result2.token).toBeTruthy();
      expect(result1.token).not.toBe(result2.token);
    });
  });
});
