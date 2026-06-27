import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MovieService } from '../../../services/movie.service';
import { CommonModule } from '@angular/common';
import { RATING_META } from '../../../enums/rating.meta';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './movie-detail.component.html'
})
export class MovieDetailComponent {
   RATING_META = RATING_META;
  private route = inject(ActivatedRoute);
  private ms = inject(MovieService);
  movie = this.ms.getById(+this.route.snapshot.paramMap.get('id')!);
}
