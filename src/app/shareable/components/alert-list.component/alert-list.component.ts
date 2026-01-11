// components/alert-list/alert-list.component.ts
import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Alert {
  id: string;
  title: string;
  time: string;
  type: 'warning' | 'info' | 'critical';
}

@Component({
  selector: 'app-alert-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="alert-container">
      <div *ngFor="let alert of alerts()" class="alert-item" [attr.data-type]="alert.type">
        <div class="alert-indicator"></div>
        <div class="alert-content">
          <p class="alert-title">{{ alert.title }}</p>
          <span class="alert-time">{{ alert.time }}</span>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./alert-list.component.scss']
})
export class AlertListComponent {
  alerts = input.required<Alert[]>();
}
