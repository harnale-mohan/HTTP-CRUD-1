import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { finalize, Observable } from 'rxjs';
import { SpinnerService } from '../service/spinner.service';

@Injectable()
export class SpinnerInterceptor implements HttpInterceptor {

  constructor(
    private _spinner : SpinnerService
  ) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    this._spinner.setSpinnerStatus(true)
    let modifySpinner = request.clone({
      setHeaders :{
        auth : "Token From LS"
      }
    })
    return next.handle(modifySpinner).pipe(
      finalize(()=>{
        this._spinner.setSpinnerStatus(false)
      })
    )
  }
}
