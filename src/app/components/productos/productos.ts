import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productos.html'
})
export class ProductosComponent {
  productos = [
    {
      nombre: 'Camisa',
      categoria: 'Ropa',
      stocks: [
        { sucursal: 'Sucursal 1', cantidad: 10 },
        { sucursal: 'Sucursal 2', cantidad: 5 }
      ]
    },
    {
      nombre: 'Pantalón',
      categoria: 'Ropa',
      stocks: [
        { sucursal: 'Sucursal 1', cantidad: 7 },
        { sucursal: 'Sucursal 3', cantidad: 12 }
      ]
    }
  ];

  totalPorProducto(producto: any): number {
    return producto.stocks.reduce((sum: number, s: any) => sum + s.cantidad, 0);
  }

  get total(): number {
    return this.productos.reduce((sum, p) => sum + this.totalPorProducto(p), 0);
  }
}
