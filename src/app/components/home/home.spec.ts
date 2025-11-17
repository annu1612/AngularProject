import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Home } from './home';
import { ApartmentService } from '../../services/apartment.service';
import { FavouriteService } from '../../services/favourite.service';
import { Apartment } from '../../models/apartment.model';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

describe('Home Component', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;
  let apartmentService: jasmine.SpyObj<ApartmentService>;
  let favouriteService: jasmine.SpyObj<FavouriteService>;

  const mockApartments: Apartment[] = [
    {
      id: '1',
      title: 'Modern Downtown Apartment',
      description: 'Beautiful apartment in city center',
      location: 'Downtown New York',
      address: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      price: 2500,
      bedrooms: 2,
      bathrooms: 2,
      squareFeet: 1200,
      isFurnished: true,
      isVegetarianPreferred: false,
      amenities: ['WiFi', 'Parking'],
      photos: ['photo1.jpg'],
      landlordId: 'landlord1',
      landlordName: 'John Doe',
      landlordEmail: 'john@example.com',
      landlordPhone: '1234567890',
      availableFrom: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
      isFeatured: true
    },
    {
      id: '2',
      title: 'Cozy Studio',
      description: 'Perfect for single person',
      location: 'Brooklyn',
      address: '456 Oak Ave',
      city: 'Brooklyn',
      state: 'NY',
      zipCode: '11201',
      price: 1800,
      bedrooms: 1,
      bathrooms: 1,
      squareFeet: 600,
      isFurnished: false,
      isVegetarianPreferred: true,
      amenities: ['Laundry'],
      photos: ['photo2.jpg'],
      landlordId: 'landlord2',
      landlordName: 'Jane Smith',
      landlordEmail: 'jane@example.com',
      landlordPhone: '0987654321',
      availableFrom: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
      isFeatured: false
    },
    {
      id: '3',
      title: 'Spacious Family House',
      description: 'Family-friendly home with yard',
      location: 'Queens',
      address: '789 Elm St',
      city: 'Queens',
      state: 'NY',
      zipCode: '11354',
      price: 3500,
      bedrooms: 4,
      bathrooms: 3,
      squareFeet: 2500,
      isFurnished: true,
      isVegetarianPreferred: false,
      amenities: ['Parking', 'Gym', 'Pool', 'Playground'],
      photos: ['photo3.jpg'],
      landlordId: 'landlord3',
      landlordName: 'Bob Johnson',
      landlordEmail: 'bob@example.com',
      landlordPhone: '5555555555',
      availableFrom: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
      isFeatured: true
    }
  ];

  beforeEach(async () => {
    const apartmentServiceSpy = jasmine.createSpyObj('ApartmentService', [
      'getAllApartments',
      'searchAndFilter',
      'sortApartments',
      'getFeaturedApartments'
    ]);
    const favouriteServiceSpy = jasmine.createSpyObj('FavouriteService', ['isFavourite', 'toggleFavourite']);

    apartmentServiceSpy.getAllApartments.and.returnValue(mockApartments);
    apartmentServiceSpy.searchAndFilter.and.returnValue(mockApartments);
    apartmentServiceSpy.sortApartments.and.returnValue(mockApartments);
    apartmentServiceSpy.getFeaturedApartments.and.returnValue(mockApartments.filter((a: Apartment) => a.isFeatured));
    favouriteServiceSpy.isFavourite.and.returnValue(false);

    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [
        { provide: ApartmentService, useValue: apartmentServiceSpy },
        { provide: FavouriteService, useValue: favouriteServiceSpy },
        { provide: ActivatedRoute, useValue: { params: of({}) } }
      ]
    }).compileComponents();

    apartmentService = TestBed.inject(ApartmentService) as jasmine.SpyObj<ApartmentService>;
    favouriteService = TestBed.inject(FavouriteService) as jasmine.SpyObj<FavouriteService>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Component Initialization', () => {
    it('should load all apartments on init', () => {
      expect(apartmentService.getAllApartments).toHaveBeenCalled();
      expect(component.allApartments.length).toBe(3);
    });

    it('should load featured apartments for carousel', () => {
      expect(apartmentService.getFeaturedApartments).toHaveBeenCalled();
      expect(component.featuredApartments.length).toBeGreaterThan(0);
    });

    it('should initialize with default page size of 6', () => {
      expect(component.pageSize).toBe(6);
      expect(component.pageIndex).toBe(0);
    });

    it('should display apartments after initialization', () => {
      expect(component.displayedApartments.length).toBe(3);
    });
  });

  describe('Search Functionality', () => {
    it('should filter apartments when search query is entered', () => {
      component.searchControl.setValue('Modern');
      fixture.detectChanges();
      
      expect(apartmentService.searchAndFilter).toHaveBeenCalled();
    });

    it('should reset page index when searching', () => {
      component.pageIndex = 2;
      component.searchControl.setValue('Studio');
      fixture.detectChanges();
      
      expect(component.pageIndex).toBe(0);
    });
  });

  describe('Filter Functionality', () => {
    it('should apply location filter', () => {
      component.filters.location = 'Brooklyn';
      component.applyFilters();
      
      expect(apartmentService.searchAndFilter).toHaveBeenCalledWith(
        jasmine.objectContaining({ location: 'Brooklyn' })
      );
    });

    it('should apply price range filter', () => {
      component.filters.minPrice = 1500;
      component.filters.maxPrice = 2500;
      component.applyFilters();
      
      expect(apartmentService.searchAndFilter).toHaveBeenCalledWith(
        jasmine.objectContaining({ minPrice: 1500, maxPrice: 2500 })
      );
    });

    it('should apply bedroom filter', () => {
      component.filters.bedrooms = 2;
      component.applyFilters();
      
      expect(apartmentService.searchAndFilter).toHaveBeenCalledWith(
        jasmine.objectContaining({ bedrooms: 2 })
      );
    });

    it('should apply bathroom filter', () => {
      component.filters.bathrooms = 2;
      component.applyFilters();
      
      expect(apartmentService.searchAndFilter).toHaveBeenCalledWith(
        jasmine.objectContaining({ bathrooms: 2 })
      );
    });

    it('should apply amenities filter', () => {
      component.selectedAmenities = ['WiFi', 'Parking'];
      component.applyFilters();
      
      expect(apartmentService.searchAndFilter).toHaveBeenCalledWith(
        jasmine.objectContaining({ amenities: ['WiFi', 'Parking'] })
      );
    });

    it('should clear all filters', () => {
      component.filters = {
        location: 'New York',
        minPrice: 1000,
        maxPrice: 3000,
        bedrooms: 2
      };
      component.selectedAmenities = ['WiFi'];

      component.clearFilters();

      expect(component.filters).toEqual({});
      expect(component.selectedAmenities).toEqual([]);
      expect(component.searchControl.value).toBe('');
    });
  });

  describe('Sorting', () => {
    it('should sort apartments by price ascending', () => {
      component.sortControl.setValue('price-asc');
      fixture.detectChanges();

      expect(apartmentService.sortApartments).toHaveBeenCalledWith(
        jasmine.any(Array),
        'price-asc'
      );
    });

    it('should sort apartments by price descending', () => {
      component.sortControl.setValue('price-desc');
      fixture.detectChanges();

      expect(apartmentService.sortApartments).toHaveBeenCalledWith(
        jasmine.any(Array),
        'price-desc'
      );
    });

    it('should sort apartments by newest first', () => {
      component.sortControl.setValue('date-newest');
      fixture.detectChanges();

      expect(apartmentService.sortApartments).toHaveBeenCalledWith(
        jasmine.any(Array),
        'date-newest'
      );
    });
  });

  describe('Pagination', () => {
    it('should calculate total apartments count', () => {
      expect(component.totalApartments).toBe(3);
    });

    it('should paginate apartments correctly', () => {
      component.pageSize = 2;
      component.pageIndex = 0;
      component.updatePaginatedApartments();

      expect(component.paginatedApartments.length).toBeLessThanOrEqual(2);
    });
  });

  describe('Carousel Functionality', () => {
    it('should have featured apartments for carousel', () => {
      expect(component.featuredApartments.length).toBeGreaterThan(0);
    });

    it('should initialize carousel index', () => {
      expect(component.currentCarouselIndex()).toBeGreaterThanOrEqual(0);
    });
  });

  describe('Favourite Functionality', () => {
    it('should check if apartment is favourite', () => {
      component.isFavourite('1');
      expect(favouriteService.isFavourite).toHaveBeenCalledWith('1');
    });

    it('should toggle favourite status with event', () => {
      const apartment = mockApartments[0];
      const event = new Event('click');
      component.toggleFavourite(apartment.id, event);
      
      expect(favouriteService.toggleFavourite).toHaveBeenCalledWith(apartment.id);
    });
  });
});
