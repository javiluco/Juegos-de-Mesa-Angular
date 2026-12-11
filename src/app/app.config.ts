import { ApplicationConfig, provideBrowserGlobalErrorListeners, LOCALE_ID  } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';
import localeEsCl from '@angular/common/locales/es-CL';

registerLocaleData(localeEsCl);


/**
 * Configuración global de la aplicación: idioma `es-CL` (formato de moneda
 * y fechas), router con las rutas de la app e hidratación del cliente (SSR).
 * y `HttpClient` para consumir JSON Server.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    { provide: LOCALE_ID, useValue: 'es-CL' },
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes), provideClientHydration(),
    provideHttpClient(withFetch())
  ]
};
