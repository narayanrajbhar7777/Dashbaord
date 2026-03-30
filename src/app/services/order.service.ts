import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OrderSummary, RevenueData } from '../models/dashboard.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private baseUrl = 'http://localhost:8181/api/orders';

  constructor(private http: HttpClient) { }

  getSummary() {
    return this.http.get<OrderSummary>(`${this.baseUrl}/summary`);
  }

  getRevenueByDate() {
    return this.http.get<RevenueData[]>(`${this.baseUrl}/date-wise`);
  }

  getRevenueByDepartment() {
    return this.http.get<any[]>(`${this.baseUrl}/department-wise`);
  }
}