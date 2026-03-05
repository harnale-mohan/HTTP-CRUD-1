import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModules } from './shared/modules/material.module';
import {HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { BlogDashboardComponent } from './shared/component/blog-dashboard/blog-dashboard.component';
import { BlogFormComponent } from './shared/component/blog-form/blog-form.component';
import { BlogCardComponent } from './shared/component/blog-card/blog-card.component'
import { FormsModule } from '@angular/forms';
import { SpinnerInterceptor } from './shared/interceptor/spinner.interceptor';
import { GetconfirmComponent } from './shared/component/getconfirm/getconfirm.component';


@NgModule({
  declarations: [
    AppComponent,
    BlogDashboardComponent,
    BlogFormComponent,
    BlogCardComponent,
    GetconfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MaterialModules,
    HttpClientModule,
    FormsModule
  ],
  providers: [
    {
      provide : HTTP_INTERCEPTORS,
      useClass : SpinnerInterceptor,
      multi : true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
