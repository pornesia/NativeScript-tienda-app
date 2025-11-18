import { Component } from '@angular/core';
import { isAndroid } from '@nativescript/core';

@Component({
  selector: 'app-tienda',
  templateUrl: './tienda.component.html',
  styleUrls: [
    './tienda.component.css',
    './tienda.component.android.css',
    './tienda.component.ios.css'
  ]
})
export class TiendaComponent {
  titulo = 'Vista Tienda';
  productos = ["Café", "Pan", "Chocolate", "Avena"];
  platformMessage = '';

  constructor() {
    if (isAndroid) {
      this.platformMessage = 'Estás en Android';
    } else {
      this.platformMessage = 'No estás en Android';
    }
  }
}