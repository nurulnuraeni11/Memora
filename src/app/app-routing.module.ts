import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'splash',
    pathMatch: 'full'
  },
  {
    path: 'splash',
    loadComponent: () => import('./auth/splash/splash.page').then(m => m.SplashPage)
  },
  {
    path: 'welcome',
    loadComponent: () => import('./auth/welcome/welcome.page').then(m => m.WelcomePage)
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then(m => m.HomePage)
  },
  {
    path: 'add-memory',
    loadComponent: () => import('./pages/add-memory/add-memory.page').then(m => m.AddMemoryPage)
  },
  {
    path: 'timeline',
    loadComponent: () => import('./pages/timeline/timeline.page').then(m => m.TimelinePage)
  },
 
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }