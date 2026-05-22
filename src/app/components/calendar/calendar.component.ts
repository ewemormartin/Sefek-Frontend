import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.css']
})
export class CalendarComponent implements OnInit {
  @Output() rangeSelected = new EventEmitter<{ start: Date | null; end: Date | null }>();

  today = new Date();
  currentYear: number = this.today.getFullYear();
  currentMonth: number = this.today.getMonth();

  startDate: Date | null = null;
  endDate: Date | null = null;

  weeks: (Date | null)[][] = [];

  monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  dayNames = ['M','T','W','T','F','S','S'];

  years: number[] = [];

  ngOnInit(): void {
    for (let y = this.today.getFullYear(); y <= this.today.getFullYear() + 3; y++) {
      this.years.push(y);
    }
    this.buildCalendar();
  }

  buildCalendar(): void {
    const firstDay = new Date(this.currentYear, this.currentMonth, 1);
    const lastDay = new Date(this.currentYear, this.currentMonth + 1, 0);

    // Monday-based week
    let startDow = firstDay.getDay();
    startDow = startDow === 0 ? 6 : startDow - 1;

    this.weeks = [];
    let week: (Date | null)[] = [];

    for (let i = 0; i < startDow; i++) week.push(null);

    for (let d = 1; d <= lastDay.getDate(); d++) {
      week.push(new Date(this.currentYear, this.currentMonth, d));
      if (week.length === 7) {
        this.weeks.push(week);
        week = [];
      }
    }

    if (week.length > 0) {
      while (week.length < 7) week.push(null);
      this.weeks.push(week);
    }
  }

  prevMonth(): void {
    if (this.currentMonth === 0) {
      this.currentMonth = 11;
      this.currentYear--;
    } else {
      this.currentMonth--;
    }
    this.buildCalendar();
  }

  nextMonth(): void {
    if (this.currentMonth === 11) {
      this.currentMonth = 0;
      this.currentYear++;
    } else {
      this.currentMonth++;
    }
    this.buildCalendar();
  }

  onMonthChange(event: Event): void {
    this.currentMonth = parseInt((event.target as HTMLSelectElement).value);
    this.buildCalendar();
  }

  onYearChange(event: Event): void {
    this.currentYear = parseInt((event.target as HTMLSelectElement).value);
    this.buildCalendar();
  }

  selectDay(day: Date | null): void {
    if (!day) return;

    const tomorrow = new Date(this.today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    if (day < tomorrow) return;

    if (!this.startDate || (this.startDate && this.endDate)) {
      this.startDate = day;
      this.endDate = null;
    } else {
      if (day < this.startDate) {
        this.endDate = this.startDate;
        this.startDate = day;
      } else {
        this.endDate = day;
      }
    }
    this.rangeSelected.emit({ start: this.startDate, end: this.endDate });
  }

  isStart(day: Date | null): boolean {
    if (!day || !this.startDate) return false;
    return day.toDateString() === this.startDate.toDateString();
  }

  isEnd(day: Date | null): boolean {
    if (!day || !this.endDate) return false;
    return day.toDateString() === this.endDate.toDateString();
  }

  isInRange(day: Date | null): boolean {
    if (!day || !this.startDate || !this.endDate) return false;
    return day > this.startDate && day < this.endDate;
  }

  isPast(day: Date | null): boolean {
    if (!day) return false;
    const tomorrow = new Date(this.today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    return day < tomorrow;
  }
}
