import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter,withHashLocation } from '@angular/router';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
// Convert deep links from the previous vanilla-JS version to Angular hash routes.
if(location.hash && !location.hash.startsWith('#/'))history.replaceState(null,'','#/'+location.hash.slice(1));
bootstrapApplication(AppComponent,{providers:[provideRouter(routes,withHashLocation())]}).catch(console.error);
