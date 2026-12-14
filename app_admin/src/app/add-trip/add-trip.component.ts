import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data.service';
import { TripFormComponent } from '../trip-form/trip-form.component';
@Component({ selector: 'app-add-trip', standalone: true, imports: [TripFormComponent, CommonModule, RouterLink], template: `
<h1>Add Trip</h1><p><a routerLink="/">Back to trips</a></p><p *ngIf="error" class="alert alert-danger">{{ error }}</p><app-trip-form [saving]="saving" (saved)="add($event)"></app-trip-form>` })
export class AddTripComponent {
  saving = false;
  error = '';
  constructor(private data: TripDataService, private router: Router) {}
  // Disable another save while this request runs and show any API error.
  add(trip: Trip): void {
    this.saving = true;
    this.error = '';
    this.data.addTrip(trip).subscribe({
      next: () => this.router.navigate(['/']),
      error: err => { this.saving = false; this.error = err.error?.message || 'Could not add the trip.'; }
    });
  }
}

