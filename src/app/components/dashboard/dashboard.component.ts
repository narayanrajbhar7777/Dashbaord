import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../../services/dashboard.service';
import { OrderService } from '../../services/order.service';
import { CommonModule } from '@angular/common';
import { NgChartsModule } from 'ng2-charts';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, NgChartsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  totalProduction = 0;
  totalDefects = 0;
  totalOrders = 0;
  totalRevenue = 0;

  productionLineChart: any;
  departmentBarChart: any;
  revenueLineChart: any;
  revenueDepartmentBarChart: any;

  constructor(private dashboardService: DashboardService,
              private orderService: OrderService) { }

  ngOnInit() {
    this.loadDashboard();
    setInterval(() => this.loadDashboard(), 60000); 
  }

  loadDashboard() {
    this.dashboardService.getSummary().subscribe((data: any) => {
      this.totalProduction = data.totalProduction;
      this.totalDefects = data.totalDefects;
    });

    this.orderService.getSummary().subscribe((data: any) => {
      this.totalOrders = data.totalOrders;
      this.totalRevenue = data.totalRevenue;
    });

    this.dashboardService.getDateWise().subscribe((data: any) => {
      this.productionLineChart = {
        labels: data.map((d: any) => d.date),
        datasets: [{ data: data.map((d: any) => d.count), label: 'Production' }]
      };
    });

    this.dashboardService.getDepartmentWise().subscribe((data: any) => {
      this.departmentBarChart = {
        labels: data.map((d: any) => d.department),
        datasets: [{ data: data.map((d: any) => d.count), label: 'Dept Production' }]
      };
    });

    this.orderService.getRevenueByDate().subscribe((data: any) => {
      this.revenueLineChart = {
        labels: data.map((d: any) => d.date),
        datasets: [{ data: data.map((d: any) => d.revenue), label: 'Revenue' }]
      };
    });

    this.orderService.getRevenueByDepartment().subscribe((data: any) => {
      this.revenueDepartmentBarChart = {
        labels: data.map((d: any) => d.department),
        datasets: [{ data: data.map((d: any) => d.revenue), label: 'Revenue by Dept' }]
      };
    });
  }
}