import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private baseUrl = 'http://localhost:8181/api/dashboard';

  constructor(private http: HttpClient) { }

  getDateWise(): Observable<any> {
    return this.http.get(`${this.baseUrl}/date-wise`);
  }

  getDepartmentWise(): Observable<any> {
    return this.http.get(`${this.baseUrl}/department-wise`);
  }

  getSummary(): Observable<any> {
    return this.http.get(`${this.baseUrl}/summary`);
  }
}