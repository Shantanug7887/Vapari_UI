import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface Transaction {
  date: string;
  invoiceNo: string;
  partyName: string;
  transactionType: string;
  paymentType: string;
  amount: number;
  balance: number;
  status: 'Paid' | 'Unpaid';
}

@Component({
  selector: 'app-sales',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sales.html',
  styleUrls: ['./sales.css']
})
export class Sales {
  title = 'Sale Invoices';

  invoiceOptions = ['Sale Invoice', 'Purchase Invoice', 'Credit Note'];
  firmOptions = ['All Firms', 'XYZ Enterprises', 'ABC Traders', 'Mango Retailers'];
  userOptions = ['All Users', 'Admin', 'Sales User 1', 'Sales User 2'];

  selectedInvoice = this.invoiceOptions[0];
  selectedFirm = this.firmOptions[0];
  selectedUser = this.userOptions[0];
  selectedDate = '';

  transactions: Transaction[] = [
    {
      date: '2026-06-18',
      invoiceNo: 'SI-1024',
      partyName: 'ABC Traders',
      transactionType: 'Sale',
      paymentType: 'Cash',
      amount: 18500,
      balance: 0,
      status: 'Paid'
    },
    {
      date: '2026-06-19',
      invoiceNo: 'SI-1041',
      partyName: 'Mango Retailers',
      transactionType: 'Sale',
      paymentType: 'Credit',
      amount: 23200,
      balance: 5200,
      status: 'Unpaid'
    },
    {
      date: '2026-06-20',
      invoiceNo: 'SI-1042',
      partyName: 'Sunrise Enterprises',
      transactionType: 'Sale',
      paymentType: 'Card',
      amount: 9800,
      balance: 0,
      status: 'Paid'
    },
    {
      date: '2026-06-21',
      invoiceNo: 'SI-1048',
      partyName: 'The Supply Co.',
      transactionType: 'Sale',
      paymentType: 'UPI',
      amount: 14400,
      balance: 2400,
      status: 'Unpaid'
    }
  ];

  constructor(private router: Router) {}

  get totalSalesAmount(): number {
    return this.transactions.reduce((sum, item) => sum + item.amount, 0);
  }

  get receivedAmount(): number {
    return this.transactions.reduce((sum, item) => sum + (item.status === 'Paid' ? item.amount : item.amount - item.balance), 0);
  }

  get balanceAmount(): number {
    return this.transactions.reduce((sum, item) => sum + item.balance, 0);
  }

  getStatusClass(status: string): string {
    return status === 'Paid' ? 'status-paid' : 'status-unpaid';
  }

  addSale(): void {
    this.router.navigate(['/sales/add']);
  }

  addPurchase(): void {
    console.log('Add Purchase - coming soon');
  }
}
