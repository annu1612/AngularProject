import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormArray, FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { ApartmentService } from '../../services/apartment.service';
import { ApartmentFormData } from '../../models/apartment.model';

@Component({
  selector: 'app-apartment-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatRadioModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './apartment-form.html',
  styleUrl: './apartment-form.scss',
})
export class ApartmentForm {
  apartmentForm: FormGroup;
  amenitiesList = ['WiFi', 'Parking', 'Gym', 'Pool', 'Pet Friendly', 'Laundry', 'Air Conditioning', 'Security', 'Playground'];
  photoUrl: string = '';

  constructor(
    private fb: FormBuilder,
    private apartmentService: ApartmentService,
    private router: Router
  ) {
    this.apartmentForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(10)]],
      description: ['', [Validators.required, Validators.minLength(50)]],
      location: ['', [Validators.required]],
      address: ['', [Validators.required]],
      city: ['', [Validators.required]],
      state: ['', [Validators.required]],
      zipCode: ['', [Validators.required, Validators.pattern(/^\d{5}$/)]],
      price: ['', [Validators.required, Validators.min(1)]],
      bedrooms: ['', [Validators.required, Validators.min(1)]],
      bathrooms: ['', [Validators.required, Validators.min(1)]],
      squareFeet: ['', [Validators.required, Validators.min(1)]],
      isFurnished: [false],
      isVegetarianPreferred: [false],
      landlordEmail: ['', [Validators.required, Validators.email]],
      landlordPhone: ['', [Validators.required, Validators.pattern(/^\+?[1-9]\d{1,14}$/)]],
      availableFrom: ['', [Validators.required]],
      isFeatured: [false],
      photos: this.fb.array([]),
      amenities: this.fb.array([])
    });

    this.initializeAmenities();
  }

  get photos(): FormArray {
    return this.apartmentForm.get('photos') as FormArray;
  }

  get amenities(): FormArray {
    return this.apartmentForm.get('amenities') as FormArray;
  }

  initializeAmenities(): void {
    this.amenitiesList.forEach(() => {
      this.amenities.push(this.fb.control(false));
    });
  }

  addPhoto(): void {
    if (this.photoUrl && this.photoUrl.trim()) {
      this.photos.push(this.fb.control(this.photoUrl));
      this.photoUrl = '';
    }
  }

  removePhoto(index: number): void {
    this.photos.removeAt(index);
  }

  getSelectedAmenities(): string[] {
    return this.amenitiesList.filter((_, index) => this.amenities.at(index).value);
  }

  onPreview(): void {
    if (this.apartmentForm.valid) {
      const formData = this.getFormData();
      this.router.navigate(['/preview-apartment'], { state: { apartmentData: formData } });
    }
  }

  onSubmit(): void {
    if (this.apartmentForm.valid) {
      const formData = this.getFormData();
      this.apartmentService.createApartment(formData);
      this.router.navigate(['/home']);
    }
  }

  private getFormData(): ApartmentFormData {
    const formValue = this.apartmentForm.value;
    return {
      ...formValue,
      amenities: this.getSelectedAmenities(),
      photos: this.photos.value
    };
  }

  getErrorMessage(fieldName: string): string {
    const field = this.apartmentForm.get(fieldName);
    
    if (field?.hasError('required')) {
      return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
    }
    
    if (field?.hasError('minlength')) {
      const minLength = field.errors?.['minlength'].requiredLength;
      return `Must be at least ${minLength} characters`;
    }
    
    if (field?.hasError('email')) {
      return 'Please enter a valid email';
    }
    
    if (field?.hasError('pattern')) {
      if (fieldName === 'zipCode') return 'Please enter a valid 5-digit ZIP code';
      if (fieldName === 'landlordPhone') return 'Please enter a valid phone number';
    }
    
    if (field?.hasError('min')) {
      return 'Value must be greater than 0';
    }
    
    return '';
  }
}
