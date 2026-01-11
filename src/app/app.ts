import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { ToastModule } from 'primeng/toast';
import { LayoutComponent } from "./shareable/components/layout.component/layout.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToastModule, RouterLinkWithHref, LayoutComponent],
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('translink');
}
