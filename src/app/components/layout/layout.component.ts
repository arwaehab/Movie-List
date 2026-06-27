import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css']
})
export class LayoutComponent {
  year = new Date().getFullYear();
  isMoviesList = false; 

  constructor(private router: Router) {
    const setFlag = (url: string) => this.isMoviesList = /^\/movies\/list\/?$/.test(url);
    setFlag(this.router.url);
    this.router.events.pipe(filter(e => e instanceof NavigationEnd))
      .subscribe((e: any) => setFlag(e.urlAfterRedirects || e.url));
  }

  logout(): void { this.router.navigateByUrl('/login'); }
}
