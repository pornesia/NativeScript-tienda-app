import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptRouterModule } from '@nativescript/angular';

import { TiendaComponent } from '../components/tienda.component';
import { ListaComponent } from '../components/lista.component';

const routes: Routes = [
  { path: '', component: TiendaComponent },
  { path: 'lista', component: ListaComponent }
];

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule]
})
export class TiendaRoutingModule {}