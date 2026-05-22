import { Component } from '@angular/core';
import { BookingComponent } from './components/booking/booking.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BookingComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}