import { Category } from '../enums/category.enum';
import { Rating }   from '../enums/rating.enum';

export interface Movie {
  id: number;
  title: string;
  posterUrl?: string;
  category: Category;
  rating: Rating;
  description?: string;
  releaseYear: number;
  director?: string;
}
