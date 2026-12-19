export interface Comment {
  id: string;
  author: string;
  text: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  community: string;
  author: string;
  avatar: string;
  image: string;
  votes: number;
  comments: Comment[];
  createdAt: string;
}

export interface Community {
  name: string;
  description: string;
  members: number;
}