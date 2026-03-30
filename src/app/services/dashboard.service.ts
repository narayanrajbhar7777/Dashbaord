import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DateWiseProduction, DepartmentProduction, ProductionSummary } from '../models/dashboard.model';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private baseUrl = 'http://localhost:8181/api/dashboard';

  constructor(private http: HttpClient) { }

  getSummary() {
    return this.http.get<ProductionSummary>(`${this.baseUrl}/summary`);
  }

  getDateWise() {
    return this.http.get<DateWiseProduction[]>(`${this.baseUrl}/date-wise`);
  }

  getDepartmentWise() {
    return this.http.get<DepartmentProduction[]>(`${this.baseUrl}/department-wise`);
  }
}