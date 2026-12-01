import {
    Component,
    Input,
    Output,
    EventEmitter
} from '@angular/core';

import { Trip } from '../models/trip';

@Component({
    selector: 'app-trip-card',
    standalone: false,
    templateUrl: './trip-card.html',
    styleUrl: './trip-card.css'
})
export class TripCard {

    @Input() trip!: Trip;

    @Output() deleteRequested = new EventEmitter<string>();

    deleteTrip(): void {
        this.deleteRequested.emit(this.trip.code);
    }
}