import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http: HttpClient) { }

  addProduct(payload: any): Observable<any> {
    if (environment.useMock) {
      const apiUrl = `${environment.apiUrl}/api/Products`;
      return this.http.post(apiUrl, payload);
    }

    // In dev when not mocking, use relative path so Angular dev-server proxy can forward the request
    return this.http.post('/api/Products', payload);
  }

  getProducts(): Observable<any> {
    if (environment.useMock) {
      const apiUrl = `${environment.apiUrl}/api/Products`;
      return this.http.get(apiUrl);
    }

    return this.http.get('/api/Products');
  }
}

