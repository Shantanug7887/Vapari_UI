import {
  HttpInterceptorFn,
  HttpResponse
} from '@angular/common/http';
import { delay } from 'rxjs/operators';
import { of } from 'rxjs';

export const mockApiInterceptor: HttpInterceptorFn = (req, next) => {
  
  // Mock API responses for development
  if (req.url.includes('/api/Products')) {
    console.log('Mock API: Intercepted request', {
      method: req.method,
      url: req.url,
      body: req.body
    });

    if (req.method === 'POST') {
      // Mock add product response
      const body = req.body as any || {};
      const mockResponse = {
        productId: Math.floor(Math.random() * 10000),
        productName: body.productName || 'Unknown Product',
        createdAt: new Date().toISOString(),
        success: true,
        message: 'Product added successfully'
      };

      console.log('Mock API: Returning response', mockResponse);

      return of(new HttpResponse({
        status: 200,
        statusText: 'OK',
        body: mockResponse
      })).pipe(delay(500)); // Simulate network delay
    }

    if (req.method === 'GET') {
      // Mock get products response
      const mockProducts = [
        { productId: 1, productName: 'Product 1', createdAt: new Date().toISOString() },
        { productId: 2, productName: 'Product 2', createdAt: new Date().toISOString() }
      ];

      return of(new HttpResponse({
        status: 200,
        statusText: 'OK',
        body: mockProducts
      })).pipe(delay(300));
    }
  }

  // Mock API for Business Profile
  if (req.url.includes('/api/BusinessProfile')) {
    console.log('Mock API: Intercepted BusinessProfile request', {
      method: req.method,
      url: req.url,
      body: req.body
    });

    if (req.method === 'POST') {
      // Mock save profile response
      const body = req.body as any || {};
      const mockResponse = {
        businessProfileId: Math.floor(Math.random() * 10000),
        businessName: body.businessName || 'Unknown Business',
        phoneNumber: body.phoneNumber || '',
        gstNumber: body.gstNumber || '',
        email: body.email || '',
        address: body.address || '',
        businessType: body.businessType || '',
        state: body.state || '',
        pincode: body.pincode || '',
        createdAt: new Date().toISOString(),
        success: true,
        message: 'Business profile saved successfully'
      };

      console.log('Mock API: Returning response', mockResponse);

      return of(new HttpResponse({
        status: 200,
        statusText: 'OK',
        body: mockResponse
      })).pipe(delay(500)); // Simulate network delay
    }
  }

  // Mock API for Customers
  if (req.url.includes('/api/Customers')) {
    console.log('Mock API: Intercepted Customers request', {
      method: req.method,
      url: req.url
    });

    if (req.method === 'GET') {
      // Mock get customers response
      const mockCustomers = [
        { customerId: 1, customerName: 'ABC Traders', phoneNumber: '9876543210', email: 'abc@traders.com' },
        { customerId: 2, customerName: 'Mango Retailers', phoneNumber: '9876543211', email: 'mango@retail.com' },
        { customerId: 3, customerName: 'Sunrise Enterprises', phoneNumber: '9876543212', email: 'sunrise@enter.com' },
        { customerId: 4, customerName: 'The Supply Co.', phoneNumber: '9876543213', email: 'supply@co.com' },
        { customerId: 5, customerName: 'XYZ Enterprises', phoneNumber: '9876543214', email: 'xyz@enter.com' }
      ];

      return of(new HttpResponse({
        status: 200,
        statusText: 'OK',
        body: mockCustomers
      })).pipe(delay(300));
    }
  }

  // Mock API for Sales
  if (req.url.includes('/api/Sales')) {
    console.log('Mock API: Intercepted Sales request', {
      method: req.method,
      url: req.url,
      body: req.body
    });

    if (req.method === 'POST') {
      // Mock create sale response
      const body = req.body as any || {};
      const mockResponse = {
        saleId: Math.floor(Math.random() * 100000),
        invoiceNo: 'SI-' + Math.floor(Math.random() * 9000) + 1000,
        customerName: body.customerName || 'Unknown Customer',
        grandTotal: body.grandTotal || 0,
        createdAt: new Date().toISOString(),
        success: true,
        message: 'Sale invoice created successfully'
      };

      console.log('Mock API: Returning response', mockResponse);

      return of(new HttpResponse({
        status: 200,
        statusText: 'OK',
        body: mockResponse
      })).pipe(delay(500)); // Simulate network delay
    }
  }

  // Pass through all other requests to the actual backend
  return next(req);
};
