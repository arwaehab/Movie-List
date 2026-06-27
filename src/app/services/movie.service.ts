import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Movie } from '../models/movie.model';
import { Category } from '../enums/category.enum';
import { Rating } from '../enums/rating.enum';

@Injectable({ providedIn: 'root' })
export class MovieService {
  private seq = 10;

  private _movies = new BehaviorSubject<Movie[]>([
    {
      id: 1,
      title: 'Weapons',
      posterUrl: 'https://pbs.twimg.com/media/Gx8t2uYXYAArEVw.jpg:large',
      category: Category.Horror,
      rating: Rating.PG13,
      description:
        'When all but one child from the same class mysteriously vanish on the same night at exactly the same time, a community is left questioning who or what is behind their disappearance.',
      releaseYear: 2025,
      director: 'Greta Villani'
    },
    {
      id: 2,
      title: 'Bring Her Back',
      posterUrl: 'https://i.ytimg.com/vi/YbtwupFdxQw/sddefault.jpg',
      category: Category.Horror,
      rating: Rating.PG13,
      description:
        'A brother and sister uncover a terrifying ritual at the secluded home of their new foster mother.',
      releaseYear: 2025,
      director: 'Tomasz Zielinski'
    },

    {
      id: 3,
      title: 'Project X',
      posterUrl: 'https://pbs.twimg.com/media/GsGYnanXMAEbuHQ.jpg:large',
      category: Category.Action,
      rating: Rating.PG,
      description:
        'The story follows a police officer fighting an antiquities smuggling gang in Europe, whose path crosses with a young diver from El Gouna, and together they face various challenges and adventures.',
      releaseYear: 2025,
      director: 'Marco Díaz'
    },
    {
      id: 4,
      title: 'Megan',
      posterUrl: 'https://i.ytimg.com/vi/h_UUoxHvQhI/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGHIgSyglMA8=&rs=AOn4CLD06YrlodLvqvLsyvHTMbcoQD18eQ',
      category: Category.Horror,
      rating: Rating.PG13,
      description:
        'When robotics engineer Gemma becomes the guardian of her orphaned niece, Cady, she thinks her new invention, a robotic AI, will be a good companion. However, M3GAN begins to behave in unexpected and shocking ways.',
      releaseYear: 2022,
      director: 'Lena Park'
    },
    
      {
      id: 5,
      title: 'The Good Nurse',
      posterUrl: 'https://i.ytimg.com/vi/OpPLpseYM0Y/hqdefault.jpg',
      category: Category.Drama,
      rating: Rating.NC17,
      description:
        'An infamous caregiver is implicated in the deaths of hundreds of hospital patients.',
      releaseYear: 2023,
      director: 'Sofia Marin'
    },
    {
      id: 6,
      title: 'Imaginary Friends',
      posterUrl: 'https://conocedores.com/wp-content/uploads/2024/06/if-amigos-imaginarios-online-streaming-02062024-1024x576.webp',
      category: Category.Comedy,
      rating: Rating.PG,
      description:
        'IF: Imaginary Friends—starring Cailey Fleming, Ryan Reynolds, and John Krasinski—is a warm, funny story about a girl who discovers she can see everyone’s imaginary friends. She goes on a magical journey to reunite those forgotten friends with their kids before they vanish. Written and directed by Krasinski, it’s a family-friendly film with a star voice cast including Phoebe Waller-Bridge and Steve Carell.',
      releaseYear: 2018,
      director: 'Peter Kovács'
    },
    {
      id: 7,
      title: 'Rocky Elghalaba',
      posterUrl: 'https://i.ytimg.com/vi/1eA3UaEJtT0/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBG195uQGIneS68WlKM-wQv-sO9fw',
      category: Category.Comedy,
      rating: Rating.G,
      description:
        'The film revolves around a young woman who works as a bodyguard and is assigned to protect a prominent businessman. Together, they go through a series of exciting and comedic situations.',
      releaseYear: 2025,
      director: 'Aisha Rahman'
    },
    {
      id: 8,
      title: 'Echo Valley',
      posterUrl: 'https://www.apple.com/tv-pr/shows-and-films/e/echo-valley/images/video-posters/poster-01/Echo_Valley_Poster_01.jpg',
      category: Category.Drama,
      rating: Rating.PG13,
      description:
        'Kate is dealing with a personal tragedy while owning and training horses in Echo Valley, an isolated and picturesque place, when her daughter, Claire, arrives at her doorstep, frightened, trembling and covered in someone blood.',
      releaseYear: 2025,
      director: 'Ibrahim Haddad'
    },
    {
      id: 9,
      title: 'Hello, Goodbye',
      posterUrl: 'https://ntvb.tmsimg.com/assets/p22077668_v_h8_aa.jpg?w=1280&h=720',
      category: Category.Romance,
      rating: Rating.PG,
      description:
        'After making a pact to break up before college, Claire and Aidan retrace the steps of their relationship on one last epic date, revisiting familiar and unexpected places as they question: stay together or say goodbye forever?',
      releaseYear: 2016,
      director: 'Noura El-Sayed'
    }
  ]);

  movies$ = this._movies.asObservable();

  getAll() { return this._movies.value; }
  getById(id: number) { return this._movies.value.find(m => m.id === id); }

  add(movie: Omit<Movie, 'id'>) {
    const m: Movie = { id: this.seq++, ...movie };
    this._movies.next([...this._movies.value, m]);
  }
}
