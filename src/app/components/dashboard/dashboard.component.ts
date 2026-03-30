import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgChartsModule } from 'ng2-charts';
import { DashboardService } from '../../services/dashboard.service';
import { OrderService } from '../../services/order.service';
import { forkJoin, interval, Subscription } from 'rxjs';
import { ChartConfiguration } from 'chart.js';

import {
  ProductionSummary,
  OrderSummary,
  DateWiseProduction,
  DepartmentProduction,
  RevenueData,
  RevenueDepartment
} from '../../models/dashboard.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, NgChartsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnDestroy {

  // 🔹 Summary Data
  totalProduction = 0;
  totalDefects = 0;
  totalOrders = 0;
  totalRevenue = 0;

  // 🔹 Chart Types
  productionLineChart!: ChartConfiguration<'line'>['data'];
  departmentBarChart!: ChartConfiguration<'bar'>['data'];
  revenueLineChart!: ChartConfiguration<'line'>['data'];
  revenueDepartmentBarChart!: ChartConfiguration<'bar'>['data'];

  private refreshSub!: Subscription;

  isLoading = false;
  errorMessage = '';

  constructor(
    private dashboardService: DashboardService,
    private orderService: OrderService
  ) {}

  chartOptions = {
  responsive: true,
  plugins: {
    legend: { position: 'bottom' }
  }
};

  ngOnInit(): void {
    this.loadDashboard();

    // 🔹 Auto refresh every 60 sec (production-safe)
    this.refreshSub = interval(60000).subscribe(() => {
      this.loadDashboard();
    });
  }

  loadDashboard(): void {
    this.isLoading = true;

    forkJoin({
      prodSummary: this.dashboardService.getSummary(),
      orderSummary: this.orderService.getSummary(),
      dateWise: this.dashboardService.getDateWise(),
      deptWise: this.dashboardService.getDepartmentWise(),
      revenueDate: this.orderService.getRevenueByDate(),
      revenueDept: this.orderService.getRevenueByDepartment()
    }).subscribe({
      next: (res: {
        prodSummary: ProductionSummary;
        orderSummary: OrderSummary;
        dateWise: DateWiseProduction[];
        deptWise: DepartmentProduction[];
        revenueDate: RevenueData[];
        revenueDept: RevenueDepartment[];
      }) => {

        this.isLoading = false;

        // 🔹 Summary
        this.totalProduction = res.prodSummary.totalProduction;
        this.totalDefects = res.prodSummary.totalDefects;
        this.totalOrders = res.orderSummary.totalOrders;
        this.totalRevenue = res.orderSummary.totalRevenue;

        // 🔹 Production Line Chart
        this.productionLineChart = {
          labels: res.dateWise.map(d => d.date),
          datasets: [
            {
              data: res.dateWise.map(d => d.count),
              label: 'Daily Production'
            }
          ]
        };

        // 🔹 Department Bar Chart
        this.departmentBarChart = {
          labels: res.deptWise.map(d => d.department),
          datasets: [
            {
              data: res.deptWise.map(d => d.count),
              label: 'Production by Department'
            }
          ]
        };

        // 🔹 Revenue Line Chart
        this.revenueLineChart = {
          labels: res.revenueDate.map(d => d.date),
          datasets: [
            {
              data: res.revenueDate.map(d => d.revenue),
              label: 'Daily Revenue'
            }
          ]
        };

        // 🔹 Revenue by Department
        this.revenueDepartmentBarChart = {
          labels: res.revenueDept.map(d => d.department),
          datasets: [
            {
              data: res.revenueDept.map(d => d.revenue),
              label: 'Revenue by Department'
            }
          ]
        };
      },

      error: (err) => {
        this.isLoading = false;
        this.errorMessage = 'Failed to load dashboard';
        console.error(err);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.refreshSub) {
      this.refreshSub.unsubscribe();
    }
  }
}