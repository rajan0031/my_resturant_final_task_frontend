import { Routes } from '@angular/router';
import { SignupLoginComp } from './signup-login-comp/signup-login-comp';
import { AllMenuAndCategory } from './all-menu-and-category/all-menu-and-category';
import { AdminDashboard } from './admin-dashboard/admin-dashboard';
import { AllUsersPage } from './all-users-page/all-users-page';
import { CategoryPage } from './category-page/category-page';
import { ReviewPage } from './review-page/review-page';
import { ReservationPage } from './reservation-page/reservation-page';

export const routes: Routes = [


    {
        path: "",
        redirectTo: 'signup',
        pathMatch: 'full'


    },
    {
        path: "",
        component: SignupLoginComp,
    },
    {
        path: "menu",
        component: AllMenuAndCategory,
    },
    {
        path: "admindashboard",
        component: AdminDashboard,
    },
    {
        path: "admindashboard/alluser",
        component: AllUsersPage,
    },
    {
        path: "admindashboard/category",
        component: CategoryPage,
    },
    {
        path: "admindashboard/review",
        component: ReviewPage,
    },
    {
        path: "admindashboard/reservation",
        component: ReservationPage,
    }

];
// AllMenuAndCategory
// AdminDashboard
// AllUsersPage
// CategoryPage
// ReviewPage
// ReservationPage