import {
    Component,
    Input,
    Output,
    EventEmitter
} from '@angular/core';

import { Trip } from '../models/trip';
import { AuthenticationService } from '../services/authentication';

@Component({
    selector: 'app-trip-card',
    standalone: false,
    templateUrl: './trip-card.html',
    styleUrl: './trip-card.css'
})
export class TripCard {

    @Input() trip!: Trip;

    @Output() deleteRequested = new EventEmitter<string>();

    constructor(
        private authenticationService: AuthenticationService
    ) {}

    public isLoggedIn()
    {
        return this.authenticationService.isLoggedIn();
    }
    
    deleteTrip(): void {
        this.deleteRequested.emit(this.trip.code);
    }
}