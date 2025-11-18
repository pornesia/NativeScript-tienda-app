import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductosService {

  private productos = [
    { id: 1, nombre: 'Camiseta', precio: 50000 },
    { id: 2, nombre: 'Zapatos', precio: 150000 },
    { id: 3, nombre: 'Gorra', precio: 30000 }
  ];

  getProductos() {
    return this.productos;
  }
}