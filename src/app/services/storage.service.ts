import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private readonly USERS_KEY = 'rent_hub_users';
  private readonly APARTMENTS_KEY = 'rent_hub_apartments';
  private readonly COMMENTS_KEY = 'rent_hub_comments';
  private readonly FAVOURITES_KEY = 'rent_hub_favourites';
  private readonly CURRENT_USER_KEY = 'rent_hub_current_user';
  private readonly AUTH_TOKEN_KEY = 'rent_hub_auth_token';
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
    this.initializeStorage();
  }

  private initializeStorage(): void {
    if (!this.isBrowser) return;
    
    if (!this.getItem(this.USERS_KEY)) {
      this.setItem(this.USERS_KEY, []);
    }
    if (!this.getItem(this.APARTMENTS_KEY)) {
      this.setItem(this.APARTMENTS_KEY, []);
    }
    if (!this.getItem(this.COMMENTS_KEY)) {
      this.setItem(this.COMMENTS_KEY, []);
    }
    if (!this.getItem(this.FAVOURITES_KEY)) {
      this.setItem(this.FAVOURITES_KEY, []);
    }
  }

  getItem<T>(key: string): T | null {
    if (!this.isBrowser) return null;
    
    const item = localStorage.getItem(key);
    if (!item) return null;
    try {
      return JSON.parse(item) as T;
    } catch (e) {
      return null;
    }
  }

  setItem<T>(key: string, value: T): void {
    if (!this.isBrowser) return;
    localStorage.setItem(key, JSON.stringify(value));
  }

  removeItem(key: string): void {
    if (!this.isBrowser) return;
    localStorage.removeItem(key);
  }

  clear(): void {
    if (!this.isBrowser) return;
    localStorage.clear();
  }

  // User-specific methods
  getUsers(): any[] {
    return this.getItem(this.USERS_KEY) || [];
  }

  saveUsers(users: any[]): void {
    this.setItem(this.USERS_KEY, users);
  }

  getCurrentUser(): any {
    return this.getItem(this.CURRENT_USER_KEY);
  }

  setCurrentUser(user: any): void {
    this.setItem(this.CURRENT_USER_KEY, user);
  }

  getAuthToken(): string | null {
    return this.getItem(this.AUTH_TOKEN_KEY);
  }

  setAuthToken(token: string): void {
    this.setItem(this.AUTH_TOKEN_KEY, token);
  }

  clearAuth(): void {
    this.removeItem(this.CURRENT_USER_KEY);
    this.removeItem(this.AUTH_TOKEN_KEY);
  }

  // Apartment-specific methods
  getApartments(): any[] {
    return this.getItem(this.APARTMENTS_KEY) || [];
  }

  saveApartments(apartments: any[]): void {
    this.setItem(this.APARTMENTS_KEY, apartments);
  }

  // Comment-specific methods
  getComments(): any[] {
    return this.getItem(this.COMMENTS_KEY) || [];
  }

  saveComments(comments: any[]): void {
    this.setItem(this.COMMENTS_KEY, comments);
  }

  // Favourite-specific methods
  getFavourites(): any[] {
    return this.getItem(this.FAVOURITES_KEY) || [];
  }

  saveFavourites(favourites: any[]): void {
    this.setItem(this.FAVOURITES_KEY, favourites);
  }
}
