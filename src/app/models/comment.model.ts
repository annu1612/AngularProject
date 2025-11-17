export interface Comment {
  id: string;
  apartmentId: string;
  userId: string;
  userName: string;
  text: string;
  createdAt: Date;
  parentId?: string;
  replies?: Comment[];
}

export interface CommentRequest {
  apartmentId: string;
  text: string;
  parentId?: string;
}
