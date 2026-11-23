import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';
import { TripCardComponent } from '../trip-card/trip-card.component';
@Component({ selector: 'app-trip-listing', standalone: true, imports: [CommonModule, RouterLink, TripCardComponent], templateUrl: './trip-listing.component.html' })
export class TripListingComponent implements OnInit {
  trips: Trip[] = [];
  message = '';
  constructor(private tripDataService: TripDataService) {}
  ngOnInit(): void { this.loadTrips(); }
  loadTrips(): void {
    this.tripDataService.getTrips().subscribe({
      next: trips => { this.trips = trips; this.message = trips.length ? '' : 'No trips found.'; },
      error: () => this.message = 'Could not load trips. Make sure the Express server and MongoDB are running.'
    });
  }
  deleteTrip(code: string): void {
    if (!confirm(`Delete trip ${code}?`)) return;
    this.tripDataService.deleteTrip(code).subscribe({
      next: () => this.loadTrips(),
      error: () => this.message = 'Could not delete the trip.'
    });
  }
}

