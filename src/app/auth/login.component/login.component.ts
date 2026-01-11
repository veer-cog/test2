import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { AuthService } from '../services/auth.service';
import { MessageService } from 'primeng/api';
import { DynamicField, DynamicFormComponent } from '../../shareable/components/dynamic-form.component/dynamic-form.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    CardModule,
    DynamicFormComponent
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  fields:DynamicField[] = [
    { name: 'email', label: 'Email Address', type: 'email', required: true },
    { name: 'password', label: 'Password', type: 'password', required: true }
  ];

  constructor(
    private auth: AuthService,
    private toast: MessageService
  ) {}

  login(data: any) {
    this.auth.login(data).subscribe({
      next: () => this.toast.add({
        severity: 'success',
        summary: 'Login Successful',
        detail: 'Welcome back'
      }),
      error: err => this.toast.add({
        severity: 'error',
        summary: 'Login Failed',
        detail: err
      })
    });
  }
}
