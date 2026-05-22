import { Component } from '@angular/core';
import { BookingComponent } from './components/booking/booking.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BookingComponent],
  template: '<app-booking></app-booking>',
  styles: []
})
export class AppComponent {}