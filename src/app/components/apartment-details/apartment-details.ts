import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { Apartment } from '../../models/apartment.model';
import { Comment } from '../../models/comment.model';
import { ApartmentService } from '../../services/apartment.service';
import { CommentService } from '../../services/comment.service';
import { FavouriteService } from '../../services/favourite.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-apartment-details',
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
    MatChipsModule,
    MatDividerModule
  ],
  templateUrl: './apartment-details.html',
  styleUrl: './apartment-details.scss',
})
export class ApartmentDetails implements OnInit {
  apartment: Apartment | null = null;
  comments: Comment[] = [];
  commentControl = new FormControl('', [Validators.required, Validators.minLength(3)]);
  replyControls: Map<string, FormControl> = new Map();
  activeReplyId: string | null = null;
  currentPhotoIndex = 0;

  constructor(
    private route: ActivatedRoute,
    private apartmentService: ApartmentService,
    private commentService: CommentService,
    public favouriteService: FavouriteService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    const apartmentId = this.route.snapshot.paramMap.get('id');
    if (apartmentId) {
      this.apartment = this.apartmentService.getApartmentById(apartmentId);
      this.loadComments(apartmentId);
    }
  }

  loadComments(apartmentId: string): void {
    this.comments = this.commentService.getCommentsByApartmentId(apartmentId);
  }

  previousPhoto(): void {
    if (this.apartment && this.apartment.photos.length > 0) {
      this.currentPhotoIndex = this.currentPhotoIndex === 0 
        ? this.apartment.photos.length - 1 
        : this.currentPhotoIndex - 1;
    }
  }

  nextPhoto(): void {
    if (this.apartment && this.apartment.photos.length > 0) {
      this.currentPhotoIndex = (this.currentPhotoIndex + 1) % this.apartment.photos.length;
    }
  }

  toggleFavourite(): void {
    if (this.apartment) {
      this.favouriteService.toggleFavourite(this.apartment.id);
    }
  }

  isFavourite(): boolean {
    return this.apartment ? this.favouriteService.isFavourite(this.apartment.id) : false;
  }

  addComment(): void {
    if (this.commentControl.valid && this.apartment) {
      this.commentService.addComment({
        apartmentId: this.apartment.id,
        text: this.commentControl.value!
      });
      this.commentControl.reset();
      this.loadComments(this.apartment.id);
    }
  }

  showReplyBox(commentId: string): void {
    this.activeReplyId = commentId;
    if (!this.replyControls.has(commentId)) {
      this.replyControls.set(commentId, new FormControl('', [Validators.required, Validators.minLength(3)]));
    }
  }

  cancelReply(): void {
    this.activeReplyId = null;
  }

  addReply(commentId: string): void {
    const replyControl = this.replyControls.get(commentId);
    if (replyControl && replyControl.valid && this.apartment) {
      this.commentService.addComment({
        apartmentId: this.apartment.id,
        text: replyControl.value!,
        parentId: commentId
      });
      replyControl.reset();
      this.activeReplyId = null;
      this.loadComments(this.apartment.id);
    }
  }

  getReplyControl(commentId: string): FormControl {
    if (!this.replyControls.has(commentId)) {
      this.replyControls.set(commentId, new FormControl('', [Validators.required, Validators.minLength(3)]));
    }
    return this.replyControls.get(commentId)!;
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
