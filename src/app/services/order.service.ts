import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private baseUrl = 'http://localhost:8181/api/orders';

  constructor(private http: HttpClient) { }

  getSummary(): Observable<any> {
    return this.http.get(`${this.baseUrl}/summary`);
  }

  getRevenueByDate(): Observable<any> {
    return this.http.get(`${this.baseUrl}/date-wise`);
  }

  getRevenueByDepartment(): Observable<any> {
    return this.http.get(`${this.baseUrl}/department-wise`);
  }
}