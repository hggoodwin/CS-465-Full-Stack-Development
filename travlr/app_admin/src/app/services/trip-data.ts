import { Inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { BROWSER_STORAGE } from '../storage';

@Injectable({
    providedIn: 'root'
})
export class TripData {

    private apiUrl = 'http://localhost:3000/api/trips';
    baseUrl = 'http://localhost:3000/api';
    
    constructor(
        private http: HttpClient,
        @Inject(BROWSER_STORAGE) private storage: Storage
    ) {}

    getTrips(): Observable<Trip[]> {
        return this.http.get<Trip[]>(this.apiUrl);
    }

    getTrip(code: string): Observable<Trip[]> {
        return this.http.get<Trip[]>(
            `${this.apiUrl}/${encodeURIComponent(code)}`
        );
    }

    addTrip(trip: Trip): Observable<Trip> {
        return this.http.post<Trip>(
            this.apiUrl,
            trip
        );
    }

    updateTrip(code: string, trip: Trip): Observable<Trip> {
        return this.http.put<Trip>(
            `${this.apiUrl}/${encodeURIComponent(code)}`,
            trip
        );
    }

    deleteTrip(code: string): Observable<{ message: string }> {
        return this.http.delete<{ message: string }>(
            `${this.apiUrl}/${encodeURIComponent(code)}`
        );
    }

    // Call to our /login endpoint, returns JWT
    login(user: User, passwd: string): Observable<AuthResponse> {
        return this.handleAuthAPICall('login', user, passwd);
    }

    // Call to our /register endpoint, creates user and returns JWT
    register(user: User, passwd: string): Observable<AuthResponse> {
        return this.handleAuthAPICall('register', user, passwd);
    }

    // helper method to process both login and register methods
    handleAuthAPICall(endpoint: string, user: User, passwd: string):
        Observable<AuthResponse> {

            let formData = {
                name: user.name,
                email: user.email,
                password: passwd
            };

            return this.http.post<AuthResponse>(this.baseUrl + '/' + endpoint,
                formData);
        }
}