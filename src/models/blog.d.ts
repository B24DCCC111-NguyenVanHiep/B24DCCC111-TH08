export interface Post {
  id: number;
  title: string;
  slug: string;
  description: string;
  content: string;
  thumbnail: string;
  tags: string[];
  status: 'draft' | 'published';
  views: number;
  createdAt: string;
  author: string;
}

export interface Tag {
  id: number;
  name: string;
}

export interface CreateTagDTO {
  name: string;
}