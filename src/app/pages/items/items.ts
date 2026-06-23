// import { Component } from '@angular/core';
// import { FormsModule } from '@angular/forms';
// import { ProductService } from '../../services/product.service';


// @Component({
//   selector: 'app-items',
//   standalone: true,
//   imports: [FormsModule],
//   templateUrl: './items.html',
//   styleUrl: './items.css'
// })
// export class Items {

//   productName = '';

//   constructor(private productService: ProductService) { }

//   saveProduct() {

//     const payload = {
//       productName: this.productName
//     };

//     this.productService
//       .addProduct(payload)
//       .subscribe({
//         next: (res: any) => {
//           alert('Product Added Successfully');
//           console.log(res);
//         },
//         error: (err: any) => {
//           console.log(err);
//         }
//       });
//   }
// }

import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-items',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './items.html',
  styleUrl: './items.css'
})
export class Items implements OnInit {

  productName = '';

  products: any[] = [];

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts()
      .subscribe({
        next: (res: any) => {
          this.products = res;
          console.log('Products:', res);
        },
        error: (err: any) => {
          console.log(err);
        }
      });
  }

  saveProduct(): void {

    const payload = {
      productName: this.productName
    };

    this.productService.addProduct(payload)
      .subscribe({
        next: (res: any) => {
          alert('Product Added Successfully');

          this.productName = '';

          this.loadProducts(); // Refresh list
        },
        error: (err: any) => {
          console.log(err);
        }
      });
  }
}