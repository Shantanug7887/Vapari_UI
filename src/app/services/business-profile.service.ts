import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BusinessProfileService {

  constructor(private http: HttpClient) { }

  saveProfile(profile: any): Observable<any> {
    if (environment.useMock) {
      return this.http.post(`${environment.apiUrl}/api/BusinessProfile`, profile);
    }

    return this.http.post('/api/BusinessProfile', profile);
  }

  getProfile(): Observable<any> {
    if (environment.useMock) {
      return this.http.get(`${environment.apiUrl}/api/BusinessProfile`);
    }

    return this.http.get('/api/BusinessProfile');
  }
}
