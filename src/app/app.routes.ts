import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { Feature1Component } from './feature1/feature1.component';
import { Feature2Component } from './feature2/feature2.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { UserComponent } from './user/user.component';
import { OldUserPageComponent } from './old-user-page/old-user-page.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { LoginComponent } from './login/login.component';
import { authGuard } from './services/authguard';
import { hasPermissionGuard } from './services/haspermissionguard';
import { canExitGuard } from './services/can-exit.guard';
import { FormComponent } from './form/form.component';

export const routes: Routes = [
    {path: '', redirectTo:'/dashboard',pathMatch:'full'},
    {path: 'dashboard', component: DashboardComponent, canActivate: [authGuard]},
    {path: 'login', component: LoginComponent},
      {
    path: 'form',
    canDeactivate: [canExitGuard],
    loadComponent: () => import('./form/form.component').then(m => m.FormComponent)
  },
    {path: 'home', component: HomeComponent,canActivateChild: [hasPermissionGuard],

        children: [
      {
        path: 'feature1',
        loadComponent: () =>
          import('./feature1/feature1.component').then(m => m.Feature1Component),
      },
            {
        path: 'feature2',
        loadComponent: () =>
          import('./feature2/feature2.component').then(m => m.Feature2Component),
      },
    ],
    },
    {path: 'about', component: AboutComponent},
    {path: 'about/:id', component: AboutComponent},
    {path: 'user', component: UserComponent},
    {path: 'user/:id', component: UserComponent},
    {path: 'contact', component: ContactComponent},
    {path: 'template-form', loadComponent: () => import('./template-form/template-form.component').then(m => m.TemplateFormComponent)},
    {path: 'reactive-form', loadComponent: () => import('./reactive-form/reactive-form.component').then(m => m.ReactiveFormComponent)}, 
    {path: 'directives',loadComponent: () => import('./directives/directives.component').then(m => m.DirectivesComponent)},
    {path: 'parent', loadComponent: () => import('./parent/parent.component').then(m => m.ParentComponent)},
    {path: 'ng-parent', loadComponent: () => import('./ng-parent/ng-parent.component').then(m => m.NgParentComponent)},
    {path: 'lifecycle-parent',loadComponent: () => import('./lifecycle-parent/lifecycle-parent.component').then(m => m.LifecycleParentComponent)},
    {
    path: 'feature1',
    loadComponent: () => import('./feature1/feature1.component').then(m => m.Feature1Component)
  },
  {
    path: 'feature2',
    loadComponent: () => import('./feature2/feature2.component').then(m => m.Feature2Component),
  },
  {path:'get-set',loadComponent: () => import('./get-set/get-set.component').then(m => m.GetSetComponent)},
  {path:'pipes',loadComponent: () => import('./pipes/pipes.component').then(m => m.PipesComponent)},
  {path:'httpclient',loadComponent: () => import('./httpclient/httpclient.component').then(m => m.HttpclientComponent)},
  {path:'rxjs-operator',loadComponent: () => import('./rxjs-operators/rxjs-operators.component').then(m => m.RxjsOperatorsComponent)},
  {path:'obs-promises',loadComponent: () => import('./observables-promises/observables-promises.component').then(m => m.ObservablesPromisesComponent)},
  {path: '**', component: PageNotFoundComponent}
];
