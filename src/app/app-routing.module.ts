import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './home/home.component';
import { BusinessesComponent } from './businesses/businesses.component';
import { ContactComponent } from './contact/contact.component';
import { AboutComponent } from './about/about.component';
import { ProfileComponent } from './profile/profile.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { ServicesComponent } from './services/services.component';
import { HabitsComponent } from './habits/habits.component';
import { HomeeComponent } from './homee/homee.component';
import { DataComponent } from './data/data.component';
import { YogaComponent } from './yoga/yoga.component';
import { LogoutComponent } from './logout/logout.component';
import { TeamComponent } from './team/team.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'businesses', component: BusinessesComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'about', component: AboutComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'home', component: HomeComponent },
  {path:'services',component:ServicesComponent},
  {path:'habits',component:HabitsComponent} , 
  {path:'homee',component:HomeeComponent},
  {path:'data',component:DataComponent},
  {path:'yoga',component:YogaComponent},
  {path:'logout',component:LogoutComponent},
  {path:'team',component:TeamComponent},// Default route for home
// Wildcard route for 404 Not Found
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
