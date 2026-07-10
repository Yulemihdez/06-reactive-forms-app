import { Component } from '@angular/core';
import reactiveRoutes from '../../../reactive/pages/reactive.routes';
import { RouterLink, RouterLinkActive } from "@angular/router";


interface MenuItem {
  title: string;
  route: string;
}
const reactiveItems = reactiveRoutes[0].children ?? [];


@Component({
  selector: 'app-side-menu',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './side-menu.html',
})
export class SideMenu {
  reactiveMenu: MenuItem[] = reactiveItems
  .filter((route)=> route.path !== '**')
  .map((route) => ({
      route: `reactive/${route.path}`,
      title: `${route.title}`,
    }))

  authMenu: MenuItem[] = [{
    title: 'Registro', route:'./auth'
  }]

  countryMenu: MenuItem[] = [{
    title: 'Países', route:'./country'
  }]


}
