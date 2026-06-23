import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { mockApiInterceptor } from './interceptors/mock-api.interceptor';
import { environment } from '../environments/environment';

import { routes } from './app.routes';

const httpProvider = environment.useMock
  ? provideHttpClient(withInterceptors([mockApiInterceptor]))
  : provideHttpClient();

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    httpProvider
  ]
};
