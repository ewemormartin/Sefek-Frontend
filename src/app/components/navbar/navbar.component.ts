import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  @Output() searchChanged = new EventEmitter<string>();
  searchTerm = '';

  onSearch(): void {
    this.searchChanged.emit(this.searchTerm);
  }

  onSearchInput(): void {
    this.searchChanged.emit(this.searchTerm);
  }
}
