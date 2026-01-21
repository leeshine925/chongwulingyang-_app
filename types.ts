
export interface Pet {
  id: string;
  name: string;
  breed: string;
  age: string;
  gender: '公' | '母';
  weight: string;
  location: string;
  distance: string;
  description: string;
  imageUrl: string;
  gallery: string[];
  tags: string[];
  shelter: {
    id: string;
    name: string;
    description?: string;
    location?: string;
    website?: string;
    verified: boolean;
  };
  category: 'dog' | 'cat' | 'other';
}

export interface Application {
  id: string;
  petId: string;
  userId: string;
  status: 'pending' | 'approved' | 'rejected';
  date: string;
  message?: string;
  // Joined fields for display
  petName?: string;
  petBreed?: string;
  petImageUrl?: string;
}

export type View = 'home' | 'detail' | 'form' | 'profile' | 'chat' | 'favorites' | 'login';
