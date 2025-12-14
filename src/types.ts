export interface Course {
  id: string;
  title: string;
  description: string;
  level: string;
  duration: string;
  price: string;
  features: string[];
  image: string;
}

export interface Teacher {
  id: string;
  name: string;
  role: string;
  experience: string;
  ieltsScore?: string;
  image: string;
  bio: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  result: string;
  comment: string;
  image: string;
}

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface Lead {
  id: number;
  name: string;
  phone: string;
  course: string;
  status: 'new' | 'contacted' | 'enrolled';
  date: string;
}