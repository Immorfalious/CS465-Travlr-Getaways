import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data.service';
import { TripFormComponent } from '../trip-form/trip-form.component';
@Component({ selector: 'app-edit-trip', standalone: true, imports: [CommonModule, RouterLink, TripFormComponent], template: `
<h1>Edit Trip</h1><p><a routerLink="/">Back to trips</a></p><p *ngIf="error" class="alert alert-danger">{{ error }}</p><p *ngIf="!trip && !error">Loading trip...</p><app-trip-form *ngIf="trip" [trip]="trip" [editing]="true" [saving]="saving" (saved)="update($event)"></app-trip-form>` })
export class EditTripComponent implements OnInit {
  trip?: Trip;
  code = '';
  saving = false;
  error = '';
  constructor(private data: TripDataService, private route: ActivatedRoute, private router: Router) {}
  // Read the trip code from the URL before loading the form.
  ngOnInit(): void {
    this.code = this.route.snapshot.paramMap.get('code') || '';
    this.data.getTrip(this.code).subscribe({
      next: trips => { if (trips.length) this.trip = trips[0]; else this.error = 'Trip not found.'; },
      error: () => this.error = 'Could not load this trip.'
    });
  }
  // Keep the current trip code when sending edits to the API.
  update(trip: Trip): void {
    this.saving = true;
    this.error = '';
    this.data.updateTrip(this.code, trip).subscribe({
      next: () => this.router.navigate(['/']),
      error: err => { this.saving = false; this.error = err.error?.message || 'Could not update the trip.'; }
    });
  }
}

