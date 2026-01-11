// pages/dashboard/dashboard.component.ts
import { Component, signal } from '@angular/core';
import { StatCardComponent } from '../shareable/components/stat-card.component/stat-card.component';
import { DataGridComponent } from '../shareable/components/data-grid.component/data-grid.component';
import { Alert, AlertListComponent } from '../shareable/components/alert-list.component/alert-list.component';
import { DashboardChartComponent } from "../shareable/components/dashboard-chart.component/dashboard-chart.component";

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [StatCardComponent, DataGridComponent, AlertListComponent, DashboardChartComponent],
  templateUrl: './dashboard.component.html',
styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  shipmentData = signal([
    { id: 'SH102', destination: 'New York', status: 'In Transit', driver: 'John Doe' },
    { id: 'SH103', destination: 'Chicago', status: 'Pending', driver: 'Jane Smith' },
  ]);

  columnDefs = [
    { field: 'id', headerName: 'Shipment ID' },
    { field: 'destination' },
    { field: 'status' },
    { field: 'driver' }
  ];

  recentAlerts = signal<Alert[]>([
    { id: '1', title: 'Vehicle V-402 maintenance due', time: '2 mins ago', type: 'warning' },
    { id: '2', title: 'Delayed shipment SH102', time: '1 hour ago', type: 'critical' }
  ]);
shipmentChartData = signal({
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Completed',
        data: [65, 59, 80, 81, 56, 55, 90],
        fill: true,
        borderColor: '#0052cc', // Primary Blue
        backgroundColor: 'rgba(0, 82, 204, 0.1)', // Light blue fill
        tension: 0.4, // Curvy lines
        borderWidth: 2
      },
      {
        label: 'Canceled',
        data: [28, 48, 40, 19, 26, 27, 10],
        fill: true,
        borderColor: '#ef4444', // Red
        backgroundColor: 'rgba(239, 68, 68, 0.05)',
        tension: 0.4,
        borderWidth: 2
      }
    ]
  });

  shipmentChartOptions = signal({
    plugins: {
        legend: { display: true, position: 'top', align: 'end' }
    },
    scales: {
        y: { beginAtZero: true }
    }
  });

  // 2. Configuration for Revenue (Bar Chart) - Example
  revenueChartData = signal({
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    datasets: [
        {
            label: 'Revenue (k)',
            data: [50, 75, 60, 90],
            backgroundColor: '#10b981', // Emerald Green
            borderRadius: 6
        }
    ]
  });
}


