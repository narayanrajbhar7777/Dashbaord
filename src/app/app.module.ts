// src/app/app.module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { NgChartsModule } from 'ng2-charts';

@NgModule({
  imports: [
    BrowserModule,
    HttpClientModule,
    NgChartsModule
  ]
})
export class AppModule { }