import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

interface SaleItem {
  id: string;
  itemName: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  discount: number;
  tax: number;
  amount: number;
}

interface SaleInvoice {
  customerId: string;
  customerName: string;
  phoneNumber: string;
  paymentType: 'Cash' | 'Credit' | 'Sale';
  invoiceDate: string;
  items: SaleItem[];
  totalAmount: number;
  totalDiscount: number;
  totalTax: number;
  grandTotal: number;
  notes: string;
}

@Component({
  selector: 'app-add-sale',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-sale.html',
  styleUrls: ['./add-sale.css']
})
export class AddSale implements OnInit {
  paymentType: 'Sale' | 'Credit' | 'Cash' = 'Sale';
  
  sale: SaleInvoice = {
    customerId: '',
    customerName: '',
    phoneNumber: '',
    paymentType: 'Cash',
    invoiceDate: new Date().toISOString().split('T')[0],
    items: [],
    totalAmount: 0,
    totalDiscount: 0,
    totalTax: 0,
    grandTotal: 0,
    notes: ''
  };

  customers: any[] = [];
  items: any[] = [];
  units = ['NONE', 'KG', 'LTR', 'PCS', 'BOX', 'SET'];

  isLoading = false;
  error: string | null = null;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCustomers();
    this.loadItems();
    this.addItemRow();
  }

  loadCustomers(): void {
    const apiUrl = environment.useMock ? `${environment.apiUrl}/api/Customers` : '/api/Customers';
    
    this.http.get(apiUrl).subscribe({
      next: (res: any) => {
        this.customers = res;
      },
      error: (err) => {
        console.error('Error loading customers:', err);
      }
    });
  }

  loadItems(): void {
    const apiUrl = environment.useMock ? `${environment.apiUrl}/api/Products` : '/api/Products';
    
    this.http.get(apiUrl).subscribe({
      next: (res: any) => {
        this.items = res;
      },
      error: (err) => {
        console.error('Error loading items:', err);
      }
    });
  }

  setPaymentType(type: 'Sale' | 'Credit' | 'Cash'): void {
    this.paymentType = type;
    this.sale.paymentType = type === 'Sale' ? 'Cash' : type;
  }

  addItemRow(): void {
    const newItem: SaleItem = {
      id: Date.now().toString(),
      itemName: '',
      quantity: 1,
      unit: 'NONE',
      pricePerUnit: 0,
      discount: 0,
      tax: 0,
      amount: 0
    };
    this.sale.items.push(newItem);
  }

  removeItemRow(index: number): void {
    this.sale.items.splice(index, 1);
    this.calculateTotals();
  }

  onItemChange(item: SaleItem): void {
    item.amount = (item.quantity * item.pricePerUnit) - item.discount + item.tax;
    this.calculateTotals();
  }

  calculateTotals(): void {
    this.sale.totalAmount = this.sale.items.reduce((sum, item) => sum + (item.quantity * item.pricePerUnit), 0);
    this.sale.totalDiscount = this.sale.items.reduce((sum, item) => sum + item.discount, 0);
    this.sale.totalTax = this.sale.items.reduce((sum, item) => sum + item.tax, 0);
    this.sale.grandTotal = this.sale.totalAmount - this.sale.totalDiscount + this.sale.totalTax;
  }

  saveSale(): void {
    if (!this.sale.customerName || this.sale.items.length === 0) {
      this.error = 'Please select a customer and add at least one item';
      return;
    }

    this.isLoading = true;
    this.error = null;

    const apiUrl = environment.useMock ? `${environment.apiUrl}/api/Sales` : '/api/Sales';

    this.http.post(apiUrl, this.sale).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        alert('Sale Invoice Created Successfully');
        this.router.navigate(['/sales']);
      },
      error: (err) => {
        this.isLoading = false;
        this.error = err.error?.message || 'Error saving sale invoice';
        console.error('Error:', err);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/sales']);
  }
}
