import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TripListing } from './trip-listing/trip-listing';
import { AddTrip } from './add-trip/add-trip';
import { EditTrip } from './edit-trip/edit-trip';
import { LoginComponent } from './login/login';

const routes: Routes = [
    { path: '', component: TripListing },
    { path: 'add-trip', component: AddTrip },
    { path: 'edit-trip/:code', component: EditTrip },
    { path: 'login', component: LoginComponent },
    { path: '**', redirectTo: '' },
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule {}