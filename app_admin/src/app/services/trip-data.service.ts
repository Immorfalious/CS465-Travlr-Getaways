import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip';
@Injectable({ providedIn: 'root' })
export class TripDataService {
  private api = 'http://localhost:3000/api/trips';
  constructor(private http: HttpClient) {}
  // Keep the API calls here so the components don't repeat the URLs.
  getTrips(): Observable<Trip[]> { return this.http.get<Trip[]>(this.api); }
  getTrip(code: string): Observable<Trip[]> { return this.http.get<Trip[]>(`${this.api}/${encodeURIComponent(code)}`); }
  addTrip(trip: Trip): Observable<Trip> { return this.http.post<Trip>(this.api, trip); }
  updateTrip(code: string, trip: Trip): Observable<Trip> { return this.http.put<Trip>(`${this.api}/${encodeURIComponent(code)}`, trip); }
  deleteTrip(code: string): Observable<{ message: string }> { return this.http.delete<{ message: string }>(`${this.api}/${encodeURIComponent(code)}`); }
}

