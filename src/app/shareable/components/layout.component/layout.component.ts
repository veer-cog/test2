import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { AvatarModule } from 'primeng/avatar';
import { InputTextModule } from 'primeng/inputtext';
import { TooltipModule } from 'primeng/tooltip';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, AvatarModule, InputTextModule, TooltipModule],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent {
  isCollapsed = false; // State for sidebar

  menuItems = [
    { label: 'Dashboard', icon: 'pi pi-th-large', active: true },
    { label: 'Fleet Management', icon: 'pi pi-car' },
    { label: 'Shipment Tracking', icon: 'pi pi-box' },
    { label: 'Route Optimization', icon: 'pi pi-map' },
    { label: 'Compliance', icon: 'pi pi-shield' },
    { label: 'Analytics & Reports', icon: 'pi pi-chart-bar' }
  ];

  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
  }
}
