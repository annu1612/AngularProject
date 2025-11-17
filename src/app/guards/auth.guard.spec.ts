import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree } from '@angular/router';
import { authGuard } from './auth.guard';
import { AuthService } from '../services/auth.service';
import { StorageService } from '../services/storage.service';
import { SignupRequest } from '../models/user.model';

describe('authGuard', () => {
  let authService: AuthService;
  let router: jasmine.SpyObj<Router>;
  let storageService: StorageService;

  beforeEach(() => {
    const routerSpy = jasmine.createSpyObj('Router', ['createUrlTree', 'navigate']);

    TestBed.configureTestingModule({
      providers: [
        AuthService,
        StorageService,
        { provide: Router, useValue: routerSpy }
      ]
    });

    authService = TestBed.inject(AuthService);
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    storageService = TestBed.inject(StorageService);
    
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should allow navigation when user is authenticated', () => {
    // Create and login a test user
    const signupData: SignupRequest = {
      email: 'test@example.com',
      password: 'password123',
      confirmPassword: 'password123',
      firstName: 'Test',
      lastName: 'User',
      phoneNumber: '1234567890',
      role: 'tenant'
    };
    authService.signup(signupData);

    const mockRoute = {} as ActivatedRouteSnapshot;
    const mockState = { url: '/home' } as RouterStateSnapshot;

    const result = TestBed.runInInjectionContext(() => 
      authGuard(mockRoute, mockState)
    );

    expect(result).toBe(true);
  });

  it('should redirect to login when user is not authenticated', () => {
    const mockUrlTree = {} as UrlTree;
    router.createUrlTree.and.returnValue(mockUrlTree);

    const mockRoute = {} as ActivatedRouteSnapshot;
    const mockState = { url: '/home' } as RouterStateSnapshot;

    const result = TestBed.runInInjectionContext(() => 
      authGuard(mockRoute, mockState)
    );

    expect(result).toBe(mockUrlTree);
    expect(router.createUrlTree).toHaveBeenCalledWith(['/login']);
  });

  it('should use Router to create redirect URL', () => {
    const mockUrlTree = {} as UrlTree;
    router.createUrlTree.and.returnValue(mockUrlTree);

    const mockRoute = {} as ActivatedRouteSnapshot;
    const mockState = { url: '/apartment-form' } as RouterStateSnapshot;

    TestBed.runInInjectionContext(() => 
      authGuard(mockRoute, mockState)
    );

    expect(router.createUrlTree).toHaveBeenCalledWith(['/login']);
  });

  it('should protect multiple routes consistently', () => {
    // Test when not authenticated
    const mockUrlTree = {} as UrlTree;
    router.createUrlTree.and.returnValue(mockUrlTree);

    const route1 = {} as ActivatedRouteSnapshot;
    const state1 = { url: '/apartment-form' } as RouterStateSnapshot;

    const result1 = TestBed.runInInjectionContext(() => 
      authGuard(route1, state1)
    );
    expect(result1).toBe(mockUrlTree);

    // Now authenticate
    const signupData: SignupRequest = {
      email: 'test@example.com',
      password: 'password123',
      confirmPassword: 'password123',
      firstName: 'Test',
      lastName: 'User',
      phoneNumber: '1234567890',
      role: 'landlord'
    };
    authService.signup(signupData);

    const route2 = {} as ActivatedRouteSnapshot;
    const state2 = { url: '/apartment-form' } as RouterStateSnapshot;

    const result2 = TestBed.runInInjectionContext(() => 
      authGuard(route2, state2)
    );
    expect(result2).toBe(true);
  });

  it('should work with different user roles', () => {
    // Test with tenant role
    const tenantData: SignupRequest = {
      email: 'tenant@example.com',
      password: 'password123',
      confirmPassword: 'password123',
      firstName: 'Tenant',
      lastName: 'User',
      phoneNumber: '1234567890',
      role: 'tenant'
    };
    authService.signup(tenantData);

    const mockRoute = {} as ActivatedRouteSnapshot;
    const mockState = { url: '/favourites' } as RouterStateSnapshot;

    const result = TestBed.runInInjectionContext(() => 
      authGuard(mockRoute, mockState)
    );

    expect(result).toBe(true);
    expect(authService.currentUser()?.role).toBe('tenant');
  });

  it('should block access after logout', () => {
    // Login first
    const signupData: SignupRequest = {
      email: 'test@example.com',
      password: 'password123',
      confirmPassword: 'password123',
      firstName: 'Test',
      lastName: 'User',
      phoneNumber: '1234567890',
      role: 'tenant'
    };
    authService.signup(signupData);

    // Verify authenticated
    let mockRoute = {} as ActivatedRouteSnapshot;
    let mockState = { url: '/home' } as RouterStateSnapshot;
    
    let result = TestBed.runInInjectionContext(() => 
      authGuard(mockRoute, mockState)
    );
    expect(result).toBe(true);

    // Logout
    authService.logout();

    // Try to access protected route
    const mockUrlTree = {} as UrlTree;
    router.createUrlTree.and.returnValue(mockUrlTree);

    mockRoute = {} as ActivatedRouteSnapshot;
    mockState = { url: '/home' } as RouterStateSnapshot;

    result = TestBed.runInInjectionContext(() => 
      authGuard(mockRoute, mockState)
    );
    expect(result).toBe(mockUrlTree);
    expect(router.createUrlTree).toHaveBeenCalledWith(['/login']);
  });
});
