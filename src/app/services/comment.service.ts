import { Injectable } from '@angular/core';
import { Comment, CommentRequest } from '../models/comment.model';
import { StorageService } from './storage.service';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class CommentService {
  constructor(
    private storageService: StorageService,
    private authService: AuthService
  ) {}

  getCommentsByApartmentId(apartmentId: string): Comment[] {
    const allComments = this.storageService.getComments();
    const apartmentComments = allComments.filter((c: Comment) => c.apartmentId === apartmentId);
    
    // Organize comments with replies
    return this.organizeCommentsWithReplies(apartmentComments);
  }

  private organizeCommentsWithReplies(comments: Comment[]): Comment[] {
    const commentMap = new Map<string, Comment>();
    const rootComments: Comment[] = [];

    // First pass: create map of all comments
    comments.forEach(comment => {
      commentMap.set(comment.id, { ...comment, replies: [] });
    });

    // Second pass: organize hierarchy
    comments.forEach(comment => {
      const commentWithReplies = commentMap.get(comment.id)!;
      if (comment.parentId) {
        const parent = commentMap.get(comment.parentId);
        if (parent) {
          parent.replies = parent.replies || [];
          parent.replies.push(commentWithReplies);
        }
      } else {
        rootComments.push(commentWithReplies);
      }
    });

    return rootComments;
  }

  addComment(commentRequest: CommentRequest): Comment {
    const comments = this.storageService.getComments();
    const currentUser = this.authService.currentUser();

    const newComment: Comment = {
      id: this.generateId(),
      apartmentId: commentRequest.apartmentId,
      userId: currentUser?.id || 'guest',
      userName: currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : 'Guest',
      text: commentRequest.text,
      createdAt: new Date(),
      parentId: commentRequest.parentId
    };

    comments.push(newComment);
    this.storageService.saveComments(comments);

    return newComment;
  }

  deleteComment(commentId: string): boolean {
    const comments = this.storageService.getComments();
    const filteredComments = comments.filter((c: Comment) => c.id !== commentId && c.parentId !== commentId);
    
    if (filteredComments.length === comments.length) return false;
    
    this.storageService.saveComments(filteredComments);
    return true;
  }

  private generateId(): string {
    return 'comment_' + Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
