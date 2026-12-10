import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';
import { AuthenticationService } from '../services/authentication';

@Component({
    selector: 'app-trip-listing',
    standalone: false,
    templateUrl: './trip-listing.html',
    styleUrl: './trip-listing.css'
})
export class TripListing implements OnInit {

    trips: Trip[] = [];
    errorMessage = '';

    constructor(
        private tripData: TripData,
        private cdr: ChangeDetectorRef,
        private authenticationService: AuthenticationService
    ) {}

    public isLoggedIn()
    {
        return this.authenticationService.isLoggedIn();
    }

    ngOnInit(): void {
        this.getTrips();
    }

    getTrips(): void {
        this.tripData.getTrips().subscribe({
            next: (trips) => {
                this.trips = trips;
                this.cdr.markForCheck();
            },
            error: (error) => {
                console.error(error);
                this.errorMessage = 'Unable to retrieve trips.';
                this.cdr.markForCheck();
            }
        });
    }

    deleteTrip(code: string): void {
        if (confirm('Are you sure you want to delete this trip?')) {
            this.tripData.deleteTrip(code).subscribe({
                next: () => {
                    this.getTrips();
                },
                error: (error) => {
                    console.error(error);
                    alert('Unable to delete trip.');
                }
            });
        }
    }
}