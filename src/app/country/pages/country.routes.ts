import { Routes } from "@angular/router";
import { CountryPage } from "./country-page/country-page";




export const countryRoutes: Routes = [
  {
    path:'',
    children: [
      {
        path:'',
        component:CountryPage,
      },
      {
        path: '**',
        redirectTo: ''
      }

    ]
  }
]

export default countryRoutes;
