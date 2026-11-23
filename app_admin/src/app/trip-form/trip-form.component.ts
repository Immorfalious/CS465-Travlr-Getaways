import { Component, EventEmitter, Input, Output, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Trip } from '../models/trip';
@Component({ selector: 'app-trip-form', standalone: true, imports: [CommonModule, FormsModule], templateUrl: './trip-form.component.html' })
export class TripFormComponent implements OnChanges {
  @Input() trip: Trip = { code: '', name: '', length: '', start: '', resort: '', perPerson: '', image: '', description: '' };
  @Input() editing = false;
  @Input() saving = false;
  @Output() saved = new EventEmitter<Trip>();
  formTrip: Trip = { ...this.trip };
  ngOnChanges(): void {
    this.formTrip = { ...this.trip, start: this.trip.start ? this.trip.start.slice(0, 10) : '' };
  }
  submit(form: NgForm): void { if (form.valid) this.saved.emit({ ...this.formTrip }); }
}

