import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatChipsModule } from '@angular/material/chips';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { Apartment, SearchFilters, SortOption } from '../../models/apartment.model';
import { ApartmentService } from '../../services/apartment.service';
import { FavouriteService } from '../../services/favourite.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatPaginatorModule,
    MatChipsModule,
    MatExpansionModule,
    MatCheckboxModule
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  featuredApartments: Apartment[] = [];
  allApartments: Apartment[] = [];
  displayedApartments: Apartment[] = [];
  paginatedApartments: Apartment[] = [];
  
  currentCarouselIndex = signal(0);
  pageSize = 6;
  pageIndex = 0;
  totalApartments = 0;

  searchControl = new FormControl('');
  sortControl = new FormControl<SortOption>('date-newest');
  
  filters: SearchFilters = {};
  amenitiesList = ['WiFi', 'Parking', 'Gym', 'Pool', 'Pet Friendly', 'Laundry', 'Air Conditioning', 'Security', 'Playground'];
  selectedAmenities: string[] = [];

  constructor(
    private apartmentService: ApartmentService,
    public favouriteService: FavouriteService
  ) {}

  ngOnInit(): void {
    this.loadApartments();
    this.startCarousel();
    
    this.searchControl.valueChanges.subscribe(() => {
      this.applyFilters();
    });
    
    this.sortControl.valueChanges.subscribe((sortOption) => {
      if (sortOption) {
        this.applySorting(sortOption);
      }
    });
  }

  loadApartments(): void {
    this.featuredApartments = this.apartmentService.getFeaturedApartments();
    this.allApartments = this.apartmentService.getAllApartments();
    this.displayedApartments = [...this.allApartments];
    this.totalApartments = this.displayedApartments.length;
    this.applySorting(this.sortControl.value || 'date-newest');
    this.updatePaginatedApartments();
  }

  startCarousel(): void {
    setInterval(() => {
      if (this.featuredApartments.length > 0) {
        this.currentCarouselIndex.update(val => 
          (val + 1) % this.featuredApartments.length
        );
      }
    }, 5000);
  }

  previousSlide(): void {
    this.currentCarouselIndex.update(val => 
      val === 0 ? this.featuredApartments.length - 1 : val - 1
    );
  }

  nextSlide(): void {
    this.currentCarouselIndex.update(val => 
      (val + 1) % this.featuredApartments.length
    );
  }

  goToSlide(index: number): void {
    this.currentCarouselIndex.set(index);
  }

  applyFilters(): void {
    this.filters.location = this.searchControl.value || undefined;
    
    if (this.selectedAmenities.length > 0) {
      this.filters.amenities = this.selectedAmenities;
    } else {
      this.filters.amenities = undefined;
    }

    this.displayedApartments = this.apartmentService.searchAndFilter(this.filters);
    this.totalApartments = this.displayedApartments.length;
    this.applySorting(this.sortControl.value || 'date-newest');
    this.pageIndex = 0;
    this.updatePaginatedApartments();
  }

  applySorting(sortOption: SortOption): void {
    this.displayedApartments = this.apartmentService.sortApartments(
      this.displayedApartments,
      sortOption
    );
    this.updatePaginatedApartments();
  }

  toggleAmenity(amenity: string): void {
    const index = this.selectedAmenities.indexOf(amenity);
    if (index > -1) {
      this.selectedAmenities.splice(index, 1);
    } else {
      this.selectedAmenities.push(amenity);
    }
    this.applyFilters();
  }

  isAmenitySelected(amenity: string): boolean {
    return this.selectedAmenities.includes(amenity);
  }

  onPriceFilterChange(min?: number, max?: number): void {
    this.filters.minPrice = min;
    this.filters.maxPrice = max;
    this.applyFilters();
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.updatePaginatedApartments();
  }

  updatePaginatedApartments(): void {
    const startIndex = this.pageIndex * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.paginatedApartments = this.displayedApartments.slice(startIndex, endIndex);
  }

  toggleFavourite(apartmentId: string, event: Event): void {
    event.stopPropagation();
    this.favouriteService.toggleFavourite(apartmentId);
  }

  isFavourite(apartmentId: string): boolean {
    return this.favouriteService.isFavourite(apartmentId);
  }

  clearFilters(): void {
    this.searchControl.setValue('');
    this.filters = {};
    this.selectedAmenities = [];
    this.loadApartments();
  }
}
