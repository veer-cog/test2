// components/stat-card/stat-card.component.ts
import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="stat-card">
      <div class="icon-container" [style.background-color]="color()">
        <i [class]="icon()"></i>
      </div>
      <div class="data-container">
        <span class="label">{{ label() }}</span>
        <h3 class="value">{{ value() }}</h3>
        <span class="trend" [class.up]="isPositive()" [class.down]="!isPositive()">
          {{ trend() }} from last month
        </span>
      </div>
    </div>
  `,
  styleUrls: ['./stat-card.component.scss']
})
export class StatCardComponent {
  label = input.required<string>();
  icon = input.required<string>();
  value = input.required<string | number>();
  trend = input<string>('0%');
  isPositive = input<boolean>(true);
  color = input<string>('#0052cc'); // Primary theme color
}
