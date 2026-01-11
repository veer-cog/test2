import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';

export interface DynamicField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password';
  required?: boolean;
}

@Component({
  selector: 'app-dynamic-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    ButtonModule
  ],
  templateUrl: './dynamic-form.component.html',
  styleUrls: ['./dynamic-form.component.scss']
})
export class DynamicFormComponent {
  @Input({ required: true }) fields!: DynamicField[];
  @Input() submitLabel = 'Submit';

  @Output() formSubmit = new EventEmitter<any>();

  form!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    const controls: any = {};
    this.fields.forEach(f => {
      controls[f.name] = ['', f.required ? Validators.required : []];
    });
    this.form = this.fb.group(controls);
  }

  submit() {
    if (this.form.invalid) return;
    this.formSubmit.emit(this.form.value);
  }
}
