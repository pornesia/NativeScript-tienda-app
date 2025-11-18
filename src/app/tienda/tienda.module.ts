import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { TiendaRoutingModule } from './routes/tienda-routing.module';

import { TiendaComponent } from './components/tienda.component';
import { ListaComponent } from './components/lista.component';

@NgModule({
  declarations: [
    TiendaComponent,
    ListaComponent
  ],
  imports: [
    NativeScriptCommonModule,
    TiendaRoutingModule
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class TiendaModule {}