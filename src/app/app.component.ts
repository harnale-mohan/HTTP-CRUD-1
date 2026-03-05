import { Component, inject, OnInit } from '@angular/core';
import { SpinnerService } from './shared/service/spinner.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  title = 'http-blog-1';
  isLoading : boolean = false
  private _spinner = inject(SpinnerService)

  ngOnInit(): void {
    this._spinner.spinnerObs$
      .subscribe({
        next : data =>{
          this.isLoading = data
        },
        error :err=>{
          console.log(err)    
      }
      })
  }
}
