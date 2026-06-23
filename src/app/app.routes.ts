import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/dashboard/dashboard')
        .then(m => m.Dashboard)
  },
  {
    path: 'parties',
    loadComponent: () =>
      import('./pages/parties/parties')
        .then(m => m.Parties)
  },
  {
    path: 'items',
    loadComponent: () =>
      import('./pages/items/items')
        .then(m => m.Items)
  },
  {
    path: 'sales',
    loadComponent: () =>
      import('./pages/sales/sales')
        .then(m => m.Sales)
  },
  {
    path: 'sales/add',
    loadComponent: () =>
      import('./pages/sales/add-sale')
        .then(m => m.AddSale)
  },
  {
    path: 'business-profile',
    loadComponent: () =>
      import('./pages/business-profile/business-profile')
        .then(m => m.BusinessProfile)
  }
];