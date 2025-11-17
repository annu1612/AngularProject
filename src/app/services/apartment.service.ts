import { Injectable } from '@angular/core';
import { Apartment, ApartmentFormData, SearchFilters, SortOption } from '../models/apartment.model';
import { StorageService } from './storage.service';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ApartmentService {
  constructor(
    private storageService: StorageService,
    private authService: AuthService
  ) {
    this.seedData();
  }

  private seedData(): void {
    const apartments = this.storageService.getApartments();
    if (apartments.length === 0) {
      const sampleApartments = this.generateSampleApartments();
      this.storageService.saveApartments(sampleApartments);
    }
  }

  getAllApartments(): Apartment[] {
    return this.storageService.getApartments();
  }

  getApartmentById(id: string): Apartment | null {
    const apartments = this.getAllApartments();
    return apartments.find(apt => apt.id === id) || null;
  }

  getFeaturedApartments(): Apartment[] {
    return this.getAllApartments().filter(apt => apt.isFeatured);
  }

  createApartment(formData: ApartmentFormData): Apartment {
    const apartments = this.getAllApartments();
    const currentUser = this.authService.currentUser();
    
    const newApartment: Apartment = {
      id: this.generateId(),
      ...formData,
      landlordId: currentUser?.id || 'guest',
      landlordName: currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : 'Guest',
      createdAt: new Date(),
      updatedAt: new Date(),
      isFeatured: formData.isFeatured || false
    };

    apartments.push(newApartment);
    this.storageService.saveApartments(apartments);
    
    return newApartment;
  }

  updateApartment(id: string, formData: Partial<ApartmentFormData>): Apartment | null {
    const apartments = this.getAllApartments();
    const index = apartments.findIndex(apt => apt.id === id);
    
    if (index === -1) return null;

    apartments[index] = {
      ...apartments[index],
      ...formData,
      updatedAt: new Date()
    };

    this.storageService.saveApartments(apartments);
    return apartments[index];
  }

  deleteApartment(id: string): boolean {
    const apartments = this.getAllApartments();
    const filteredApartments = apartments.filter(apt => apt.id !== id);
    
    if (filteredApartments.length === apartments.length) return false;
    
    this.storageService.saveApartments(filteredApartments);
    return true;
  }

  searchAndFilter(filters: SearchFilters): Apartment[] {
    let apartments = this.getAllApartments();

    if (filters.location) {
      const searchTerm = filters.location.toLowerCase();
      apartments = apartments.filter(apt => 
        apt.city.toLowerCase().includes(searchTerm) ||
        apt.state.toLowerCase().includes(searchTerm) ||
        apt.location.toLowerCase().includes(searchTerm)
      );
    }

    if (filters.minPrice !== undefined) {
      apartments = apartments.filter(apt => apt.price >= filters.minPrice!);
    }

    if (filters.maxPrice !== undefined) {
      apartments = apartments.filter(apt => apt.price <= filters.maxPrice!);
    }

    if (filters.bedrooms !== undefined) {
      apartments = apartments.filter(apt => apt.bedrooms >= filters.bedrooms!);
    }

    if (filters.bathrooms !== undefined) {
      apartments = apartments.filter(apt => apt.bathrooms >= filters.bathrooms!);
    }

    if (filters.isFurnished !== undefined) {
      apartments = apartments.filter(apt => apt.isFurnished === filters.isFurnished);
    }

    if (filters.isVegetarianPreferred !== undefined) {
      apartments = apartments.filter(apt => apt.isVegetarianPreferred === filters.isVegetarianPreferred);
    }

    if (filters.amenities && filters.amenities.length > 0) {
      apartments = apartments.filter(apt => 
        filters.amenities!.every(amenity => apt.amenities.includes(amenity))
      );
    }

    return apartments;
  }

  sortApartments(apartments: Apartment[], sortOption: SortOption): Apartment[] {
    const sorted = [...apartments];
    
    switch (sortOption) {
      case 'price-asc':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return sorted.sort((a, b) => b.price - a.price);
      case 'date-newest':
        return sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      case 'date-oldest':
        return sorted.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      default:
        return sorted;
    }
  }

  private generateId(): string {
    return 'apt_' + Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  private generateSampleApartments(): Apartment[] {
    return [
      {
        id: this.generateId(),
        title: 'Luxury Downtown Apartment',
        description: 'Beautiful modern apartment in the heart of downtown with stunning city views.',
        location: 'Downtown',
        address: '123 Main Street',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        price: 2500,
        bedrooms: 2,
        bathrooms: 2,
        squareFeet: 1200,
        isFurnished: true,
        isVegetarianPreferred: false,
        amenities: ['Parking', 'Gym', 'Pool', 'WiFi', 'Air Conditioning'],
        photos: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'],
        landlordId: 'sample1',
        landlordName: 'John Doe',
        landlordEmail: 'john@example.com',
        landlordPhone: '+1-234-567-8900',
        availableFrom: new Date('2025-12-01'),
        createdAt: new Date('2025-11-01'),
        updatedAt: new Date('2025-11-01'),
        isFeatured: true
      },
      {
        id: this.generateId(),
        title: 'Cozy Studio Near Park',
        description: 'Perfect studio apartment for singles, located near Central Park.',
        location: 'Upper West Side',
        address: '456 Park Avenue',
        city: 'New York',
        state: 'NY',
        zipCode: '10025',
        price: 1800,
        bedrooms: 1,
        bathrooms: 1,
        squareFeet: 600,
        isFurnished: false,
        isVegetarianPreferred: true,
        amenities: ['WiFi', 'Laundry', 'Security'],
        photos: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800'],
        landlordId: 'sample2',
        landlordName: 'Jane Smith',
        landlordEmail: 'jane@example.com',
        landlordPhone: '+1-234-567-8901',
        availableFrom: new Date('2025-11-15'),
        createdAt: new Date('2025-10-15'),
        updatedAt: new Date('2025-10-15'),
        isFeatured: true
      },
      {
        id: this.generateId(),
        title: 'Spacious Family Home',
        description: 'Large apartment perfect for families with kids, close to schools.',
        location: 'Brooklyn',
        address: '789 Brooklyn Ave',
        city: 'Brooklyn',
        state: 'NY',
        zipCode: '11201',
        price: 3200,
        bedrooms: 3,
        bathrooms: 2,
        squareFeet: 1800,
        isFurnished: true,
        isVegetarianPreferred: false,
        amenities: ['Parking', 'Gym', 'Playground', 'WiFi', 'Pet Friendly'],
        photos: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'],
        landlordId: 'sample3',
        landlordName: 'Mike Johnson',
        landlordEmail: 'mike@example.com',
        landlordPhone: '+1-234-567-8902',
        availableFrom: new Date('2025-12-15'),
        createdAt: new Date('2025-10-20'),
        updatedAt: new Date('2025-10-20'),
        isFeatured: true
      },
      {
        id: this.generateId(),
        title: 'Modern Loft in Brooklyn',
        description: 'Industrial-style loft with high ceilings and lots of natural light.',
        location: 'Williamsburg',
        address: '321 Bedford Ave',
        city: 'Brooklyn',
        state: 'NY',
        zipCode: '11211',
        price: 2800,
        bedrooms: 2,
        bathrooms: 1,
        squareFeet: 1400,
        isFurnished: false,
        isVegetarianPreferred: false,
        amenities: ['WiFi', 'Air Conditioning', 'Laundry'],
        photos: ['https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800'],
        landlordId: 'sample4',
        landlordName: 'Sarah Williams',
        landlordEmail: 'sarah@example.com',
        landlordPhone: '+1-234-567-8903',
        availableFrom: new Date('2025-11-20'),
        createdAt: new Date('2025-10-25'),
        updatedAt: new Date('2025-10-25'),
        isFeatured: false
      }
    ];
  }
}
