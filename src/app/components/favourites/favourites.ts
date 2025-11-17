import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { Apartment } from '../../models/apartment.model';
import { FavouriteService } from '../../services/favourite.service';

@Component({
  selector: 'app-favourites',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule
  ],
  templateUrl: './favourites.html',
  styleUrl: './favourites.scss',
})
export class Favourites implements OnInit {
  favouriteApartments: Apartment[] = [];

  constructor(public favouriteService: FavouriteService) {}

  ngOnInit(): void {
    this.loadFavourites();
  }

  loadFavourites(): void {
    this.favouriteApartments = this.favouriteService.getFavouriteApartments();
  }

  removeFavourite(apartmentId: string, event: Event): void {
    event.stopPropagation();
    this.favouriteService.toggleFavourite(apartmentId);
    this.loadFavourites();
  }
}
