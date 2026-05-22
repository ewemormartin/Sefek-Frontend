import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Chef } from '../models/chef.model';
import { Booking } from '../models/booking.model';

@Injectable({
  providedIn: 'root'
})
export class ChefService {
  private chefsUrl = 'https://chat-4b282-default-rtdb.europe-west1.firebasedatabase.app/chefs.json';
  private apiUrl = 'http://127.0.0.1:8000/api/berlesek';

  constructor(private http: HttpClient) {}

  getChefs(): Observable<Chef[]> {
    return this.http.get<any>(this.chefsUrl).pipe(
      map((data: any) => {
        const arr = Array.isArray(data) ? data : Object.values(data);
        return arr.filter((c: any) => c !== null).map((c: any) => ({
          id: c.id,
          name: c.name,
          cuisine: c.cuisine,
          dailyRate: c.dailyRate ?? c.daily_rate ?? 0,
          baseFee: c.baseFee ?? c.base_fee ?? 0
        }));
      })
    );
  }

  createBooking(booking: Booking): Observable<any> {
    return this.http.post(this.apiUrl, booking);
  }
}