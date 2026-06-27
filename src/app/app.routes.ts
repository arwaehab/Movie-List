import { Routes } from '@angular/router';

import { LayoutComponent } from './components/layout/layout.component';
import { LoginComponent } from './components/auth/login/login.component';
import { AuthGuard } from './guards/auth.guard';
import { MovieListComponent } from './components/movies/movie-list/movie-list.component';
import { AddMovieComponent } from './components/movies/add-movie/add-movie.component';
import { MovieDetailComponent } from './components/movies/movie-detail/movie-detail.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
        {
        path: 'movies',
        component:LayoutComponent,
        canActivate: [AuthGuard],
        
    children: [
          { path: 'list', component: MovieListComponent },
          { path: 'add', component: AddMovieComponent },     
          { path: ':id', component: MovieDetailComponent },
          { path: '', pathMatch: 'full', redirectTo: 'list' },
        
    ]
  },
      {
        path: 'watchlist',
        canActivate:[AuthGuard],
        loadChildren: () =>
          import('./components/watchlist/watchlist.module').then(m => m.WatchlistModule) 
      },
      { path: '**', redirectTo: '/login' }
];
