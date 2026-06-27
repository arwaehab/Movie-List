import {CanLoad, CanActivate, Router ,UrlTree } from '@angular/router';
import { Injectable } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Injectable ({
    providedIn : 'root'
})
export class AuthGuard implements CanActivate ,CanLoad {
    constructor(private auth: AuthService , private router: Router){}
    private check(): boolean | UrlTree {
    return this.auth.isLoggedIn() ? true : this.router.parseUrl('/login');
    }

    canActivate(): boolean | UrlTree { return this.check(); }
    canLoad(): boolean | UrlTree { return this.check(); }
}