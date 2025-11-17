import { Injectable, signal } from '@angular/core';
import { Favourite } from '../models/favourite.model';
import { Apartment } from '../models/apartment.model';
import { StorageService } from './storage.service';
import { AuthService } from './auth.service';
import { ApartmentService } from './apartment.service';

@Injectable({
  providedIn: 'root'
})
export class FavouriteService {
  private favouritesSignal = signal<Favourite[]>([]);
  favourites = this.favouritesSignal.asReadonly();

  constructor(
    private storageService: StorageService,
    private authService: AuthService,
    private apartmentService: ApartmentService
  ) {
    this.loadFavourites();
  }

  private loadFavourites(): void {
    const userId = this.authService.getCurrentUserId();
    if (userId) {
      const allFavourites = this.storageService.getFavourites();
      const userFavourites = allFavourites.filter((f: Favourite) => f.userId === userId);
      this.favouritesSignal.set(userFavourites);
    }
  }

  isFavourite(apartmentId: string): boolean {
    return this.favouritesSignal().some(f => f.apartmentId === apartmentId);
  }

  toggleFavourite(apartmentId: string): boolean {
    const userId = this.authService.getCurrentUserId();
    if (!userId) return false;

    const allFavourites = this.storageService.getFavourites();
    const existingIndex = allFavourites.findIndex(
      (f: Favourite) => f.userId === userId && f.apartmentId === apartmentId
    );

    if (existingIndex !== -1) {
      // Remove from favourites
      allFavourites.splice(existingIndex, 1);
      this.storageService.saveFavourites(allFavourites);
      this.loadFavourites();
      return false;
    } else {
      // Add to favourites
      const newFavourite: Favourite = {
        id: this.generateId(),
        userId,
        apartmentId,
        createdAt: new Date()
      };
      allFavourites.push(newFavourite);
      this.storageService.saveFavourites(allFavourites);
      this.loadFavourites();
      return true;
    }
  }

  getFavouriteApartments(): Apartment[] {
    const userId = this.authService.getCurrentUserId();
    if (!userId) return [];

    const allFavourites = this.storageService.getFavourites();
    const userFavourites = allFavourites.filter((f: Favourite) => f.userId === userId);
    
    const apartments: Apartment[] = [];
    userFavourites.forEach((fav: Favourite) => {
      const apartment = this.apartmentService.getApartmentById(fav.apartmentId);
      if (apartment) {
        apartments.push(apartment);
      }
    });

    return apartments;
  }

  private generateId(): string {
    return 'fav_' + Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
