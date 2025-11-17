import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { ApartmentFormData } from '../../models/apartment.model';
import { ApartmentService } from '../../services/apartment.service';

@Component({
  selector: 'app-preview-apartment',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatDividerModule
  ],
  templateUrl: './preview-apartment.html',
  styleUrl: './preview-apartment.scss',
})
export class PreviewApartment implements OnInit {
  apartmentData: ApartmentFormData | null = null;
  currentPhotoIndex = 0;

  constructor(
    private router: Router,
    private location: Location,
    private apartmentService: ApartmentService
  ) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras?.state) {
      this.apartmentData = navigation.extras.state['apartmentData'];
    }
  }

  ngOnInit(): void {
    if (!this.apartmentData) {
      this.router.navigate(['/apartment-form']);
    }
  }

  goBack(): void {
    this.location.back();
  }

  submitApartment(): void {
    if (this.apartmentData) {
      this.apartmentService.createApartment(this.apartmentData);
      this.router.navigate(['/home']);
    }
  }

  nextPhoto(): void {
    if (this.apartmentData && this.apartmentData.photos.length > 0) {
      this.currentPhotoIndex = (this.currentPhotoIndex + 1) % this.apartmentData.photos.length;
    }
  }

  previousPhoto(): void {
    if (this.apartmentData && this.apartmentData.photos.length > 0) {
      this.currentPhotoIndex = this.currentPhotoIndex === 0 
        ? this.apartmentData.photos.length - 1 
        : this.currentPhotoIndex - 1;
    }
  }
}
