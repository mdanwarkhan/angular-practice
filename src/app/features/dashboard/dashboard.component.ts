import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgApexchartsModule } from 'ng-apexcharts';
import {
  ApexChart,
  ApexNonAxisChartSeries,
  ApexResponsive,
  ApexAxisChartSeries,
  ApexXAxis,
  ApexTitleSubtitle,
} from 'ng-apexcharts';
import { DashboardService } from './dashboard.service';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [CommonModule, NgApexchartsModule, RouterModule, MatCardModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent {
  // Pie Chart for Case Status
  pieChartSeries: ApexNonAxisChartSeries;
  pieChartLabels: string[];
  pieChartOptions: ApexChart;

  // Bar Chart for Monthly Cases
  barChartSeries: ApexAxisChartSeries;
  barChartXaxis: ApexXAxis;

  // Line Chart for Client Growth
  lineChartSeries: ApexAxisChartSeries;
  lineChartXaxis: ApexXAxis;

  totalClients = 25;
  totalCases = 40;
  upcomingCourtDates = 3;
  unreadNotifications = 2;

  constructor(private dashboardService: DashboardService) {
    const stats = this.dashboardService.getCaseStats();
    const monthlyCases = this.dashboardService.getMonthlyCases();
    const clientGrowth = this.dashboardService.getClientGrowth();

    // Pie chart
    this.pieChartSeries = [stats.open, stats.pending, stats.closed];
    this.pieChartLabels = ['Open', 'Pending', 'Closed'];
    this.pieChartOptions = {
      type: 'pie',
    };

    // Bar chart
    this.barChartSeries = [
      {
        name: 'Cases',
        data: monthlyCases.map((m) => m.count),
      },
    ];
    this.barChartXaxis = {
      categories: monthlyCases.map((m) => m.month),
    };

    // Line chart
    this.lineChartSeries = [
      {
        name: 'Clients',
        data: clientGrowth.map((g) => g.total),
      },
    ];
    this.lineChartXaxis = {
      categories: clientGrowth.map((g) => g.month),
    };
  }
}
