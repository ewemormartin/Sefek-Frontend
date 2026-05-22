import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { NavbarComponent } from '../navbar/navbar.component';
import { CalendarComponent } from '../calendar/calendar.component';
import { ChefService } from '../../services/chef.service';
import { Chef } from '../../models/chef.model';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, NavbarComponent, CalendarComponent],
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.css']
})
export class BookingComponent implements OnInit {
  allChefs: Chef[] = [];
  filteredChefs: Chef[] = [];
  selectedChef: Chef | null = null;

  startDate: Date | null = null;
  endDate: Date | null = null;

  feedbackMessage = '';
  feedbackType: 'success' | 'error' | '' = '';
  isLoading = false;

  constructor(private chefService: ChefService) {}

  ngOnInit(): void {
    this.chefService.getChefs().subscribe({
      next: (data: any) => {
        // Firebase returns object or array
        if (Array.isArray(data)) {
          this.allChefs = data.filter((c: any) => c !== null);
        } else {
          this.allChefs = Object.values(data).filter((c: any) => c !== null) as Chef[];
        }
        this.filteredChefs = [...this.allChefs];
      },
      error: () => {
        this.showFeedback('Nem sikerült betölteni a séfek listáját.', 'error');
      }
    });
  }

  onSearch(term: string): void {
    const t = term.toLowerCase().trim();
    if (!t) {
      this.filteredChefs = [...this.allChefs];
    } else {
      this.filteredChefs = this.allChefs.filter(c =>
        c.name.toLowerCase().includes(t) ||
        c.cuisine.toLowerCase().includes(t)
      );
    }
  }

  selectChef(chef: Chef): void {
    this.selectedChef = this.selectedChef?.id === chef.id ? null : chef;
  }

  removeChef(): void {
    this.selectedChef = null;
  }

  onRangeSelected(range: { start: Date | null; end: Date | null }): void {
    this.startDate = range.start;
    this.endDate = range.end;
  }

  formatDate(d: Date): string {
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  submitBooking(): void {
    if (!this.selectedChef) {
      this.showFeedback('Kérjük, válasszon séfet!', 'error');
      return;
    }
    if (!this.startDate || !this.endDate) {
      this.showFeedback('Kérjük, válasszon időszakot a naptárban!', 'error');
      return;
    }

    this.isLoading = true;
    this.feedbackMessage = '';
    this.feedbackType = '';

    const booking = {
      uid: 101,
      chefId: this.selectedChef.id,
      startDate: this.formatDate(this.startDate),
      endDate: this.formatDate(this.endDate),
      dailyRate: this.selectedChef.dailyRate,
      baseFee: this.selectedChef.baseFee
    };

    this.chefService.createBooking(booking).subscribe({
      next: () => {
        this.isLoading = false;
        this.showFeedback('Sikeres foglalás! Jó étvágyat kívánunk!', 'success');
        this.selectedChef = null;
        this.startDate = null;
        this.endDate = null;
      },
      error: (err) => {
        this.isLoading = false;
        const msg = err?.error?.error || 'Sikertelen foglalás. Kérjük, próbálja újra.';
        this.showFeedback(msg, 'error');
      }
    });
  }

  showFeedback(msg: string, type: 'success' | 'error'): void {
    this.feedbackMessage = msg;
    this.feedbackType = type;
  }
}
