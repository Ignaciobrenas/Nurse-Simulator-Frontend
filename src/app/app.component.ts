import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './layout/footer/footer.component';
import { Navbar } from './layout/navbar/navbar.component';

@Component({
  imports: [Navbar, RouterOutlet, Footer],
  selector: 'app-root',
  styleUrl: './app.component.css',
  templateUrl: './app.component.html',
})
export class App {
  protected readonly title = signal('nurse-simulator-frontend');
}
