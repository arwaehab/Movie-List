import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })

export class AuthService {
  private  readonly KEY = 'isLoggedIn'
  constructor (private router : Router ) {}

  login(username: string, password: string) : boolean {
  const ok = username === 'Admin' && password === '1234' ;
  if(ok) localStorage.setItem(this.KEY ,'true');
return ok; }
  logout() :void{ 
    localStorage.removeItem(this.KEY); 
    this.router.navigate(['/login']);
  }
  isLoggedIn() : boolean {
  return localStorage.getItem(this.KEY) === 'true';
  }
  
}

