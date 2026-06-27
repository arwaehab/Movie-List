import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormControl } from '@angular/forms';

import { MovieService } from '../../../services/movie.service';
import { WatchlistService } from '../../../services/watchlist.service';
import { Category } from '../../../enums/category.enum';
import { Rating } from '../../../enums/rating.enum';
import { RATING_META } from '../../../enums/rating.meta'; 
import { TruncatePipe } from '../../../pipes/truncate.pipe';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, TruncatePipe],
  templateUrl: './movie-list.component.html'
})
export class MovieListComponent {
  private ms = inject(MovieService);
  wl = inject(WatchlistService);
  RATING_META = RATING_META;
  categories = ['All', ...Object.values(Category)];
  categoryCtrl = new FormControl<'All' | Category>('All', { nonNullable: true });

  get movies() {
    const sel = this.categoryCtrl.value;
    const all = this.ms.getAll();
    return sel === 'All' ? all : all.filter(m => m.category === sel);
  }

  categoryClass(c: Category){
    switch (c) {
      case Category.Action:  return 'chip chip--action';
      case Category.Comedy:  return 'chip chip--comedy';
      case Category.Drama:   return 'chip chip--drama';
      case Category.Horror:  return 'chip chip--horror';
      case Category.Romance: return 'chip chip--romance';
      default: return 'chip';
    }
  }

  ratingBadge(r: Rating){
    switch (r) {
      case Rating.G:    return { text: 'G',     cls: 'badge-rating badge-rating--g' };
      case Rating.PG:   return { text: 'PG',    cls: 'badge-rating badge-rating--pg' };
      case Rating.PG13: return { text: 'PG-13', cls: 'badge-rating badge-rating--pg13' };
      case Rating.NC17: return { text: 'NC-17', cls: 'badge-rating badge-rating--nc17' };
      default:          return { text: 'NR',    cls: 'badge-rating' };
    }
  }
}
