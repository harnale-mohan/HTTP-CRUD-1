import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Iblog } from '../models/blog';

@Injectable({
  providedIn: 'root'
})
export class SpinnerService {

  constructor() { }

  private _spinnerSub$ : BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false)
  spinnerObs$ : Observable<boolean> = this._spinnerSub$.asObservable()

  setSpinnerStatus(flag : boolean){
    this._spinnerSub$.next(flag)
  }
}
