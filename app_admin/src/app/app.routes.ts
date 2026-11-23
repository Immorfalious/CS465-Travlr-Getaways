import { Routes } from '@angular/router';
import { TripListingComponent } from './trip-listing/trip-listing.component';
import { AddTripComponent } from './add-trip/add-trip.component';
import { EditTripComponent } from './edit-trip/edit-trip.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { adminGuard } from './services/admin.guard';
export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: '', component: TripListingComponent, canActivate: [adminGuard] },
  { path: 'add-trip', component: AddTripComponent, canActivate: [adminGuard] },
  { path: 'edit-trip/:code', component: EditTripComponent, canActivate: [adminGuard] },
  { path: '**', redirectTo: '' }
];
