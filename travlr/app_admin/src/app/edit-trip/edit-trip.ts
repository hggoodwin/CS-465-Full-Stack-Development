import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

@Component({
    selector: 'app-edit-trip',
    standalone: false,
    templateUrl: './edit-trip.html',
    styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {

    trip: Trip = {
        code: '',
        name: '',
        length: '',
        start: '',
        resort: '',
        perPerson: '',
        image: '',
        description: '',
        description2: ''
    };

    tripCode = '';
    errorMessage = '';
    loaded = false;

    constructor(
        private tripData: TripData,
        private route: ActivatedRoute,
        private router: Router,
        private cdr: ChangeDetectorRef
    ) {}

    ngOnInit(): void {
        this.tripCode = this.route.snapshot.paramMap.get('code') || '';

        this.tripData.getTrip(this.tripCode).subscribe({
            next: (trips) => {
                if (trips.length > 0) {
                    this.trip = trips[0];
                    this.trip.start = this.trip.start.substring(0, 10);
                    this.loaded = true;
                } else {
                    this.errorMessage = 'Trip not found.';
                }

                this.cdr.markForCheck();
            },
            error: (error) => {
                console.error(error);
                this.errorMessage = 'Unable to retrieve trip.';
                this.cdr.markForCheck();
            }
        });
    }

    onSubmit(): void {
        this.tripData.updateTrip(this.tripCode, this.trip).subscribe({
            next: () => {
                this.router.navigate(['/']);
            },
            error: (error) => {
                console.error(error);
                this.errorMessage =
                    error.error?.message || 'Unable to update trip.';
                this.cdr.markForCheck();
            }
        });
    }
}