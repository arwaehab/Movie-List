import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class WatchlistService {
  private _list = new BehaviorSubject<number[]>([]);
  list$ = this._list.asObservable();

  add(_id: number) {}
  remove(_id: number) {}
  has(_id: number) { return false; } 
}

