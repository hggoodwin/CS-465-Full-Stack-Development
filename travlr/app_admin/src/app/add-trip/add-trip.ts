import { Component, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

@Component({
    selector: 'app-add-trip',
    standalone: false,
    templateUrl: './add-trip.html',
    styleUrl: './add-trip.css'
})
export class AddTrip {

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

    errorMessage = '';

    constructor(
        private tripData: TripData,
        private router: Router,
        private cdr: ChangeDetectorRef
    ) {}

    onSubmit(): void {
        this.tripData.addTrip(this.trip).subscribe({
            next: () => {
                this.router.navigate(['/']);
            },
            error: (error) => {
                console.error(error);
                this.errorMessage =
                    error.error?.message || 'Unable to add trip.';
                this.cdr.markForCheck();
            }
        });
    }
}