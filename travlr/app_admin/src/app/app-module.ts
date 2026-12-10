import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { TripListing } from './trip-listing/trip-listing';
import { TripCard } from './trip-card/trip-card';
import { AddTrip } from './add-trip/add-trip';
import { EditTrip } from './edit-trip/edit-trip';
import { NavbarComponent } from './navbar/navbar';
import { authInterceptProvider } from './utils/jwt-interceptor';

@NgModule({
  declarations: [App, TripListing, TripCard, AddTrip, EditTrip],
  imports: [BrowserModule, AppRoutingModule, FormsModule, ReactiveFormsModule, NavbarComponent],
  providers: [provideBrowserGlobalErrorListeners(), provideHttpClient(withInterceptorsFromDi()), authInterceptProvider],
  bootstrap: [App],
})
export class AppModule {}
