import { Injectable } from '@angular/core';
import { Empresa, Producto } from '../models';

@Injectable({ providedIn: 'root' })
export class DataService {
  private empresa: Empresa = {
    nombre: 'Fashion Trends S.A.',
    ruc: '1799999999001',
    direccion: 'Av. Amazonas N34-123 y República, Quito',
    telefono: '+593 2 222 2222',
    email: 'info@fashiontrends.ec',
    sucursales: [
      { id: 1, nombre: 'Matriz – Centro', direccion: 'Av. Colón y 10 de Agosto' },
      { id: 2, nombre: 'Sucursal Norte', direccion: 'C.C. El Jardín' },
      { id: 3, nombre: 'Sucursal Sur', direccion: 'Av. Maldonado y Morán Valverde' },
      { id: 4, nombre: 'Sucursal Valle', direccion: 'Cumbayá – Vía Interoceánica' },
      { id: 5, nombre: 'Sucursal Costa', direccion: 'Guayaquil – Mall del Sol' },
    ],
  };

  private productos: Producto[] = [
    {
      id: 101,
      nombre: 'Camisa Slim Fit',
      categoria: 'Camisas',
      stocks: [
        { sucursalId: 1, sucursal: 'Matriz – Centro', stock: 35 },
        { sucursalId: 2, sucursal: 'Sucursal Norte', stock: 18 },
        { sucursalId: 3, sucursal: 'Sucursal Sur', stock: 22 },
        { sucursalId: 4, sucursal: 'Sucursal Valle', stock: 12 },
        { sucursalId: 5, sucursal: 'Sucursal Costa', stock: 28 },
      ],
    },
    {
      id: 102,
      nombre: 'Pantalón Chino',
      categoria: 'Pantalones',
      stocks: [
        { sucursalId: 1, sucursal: 'Matriz – Centro', stock: 40 },
        { sucursalId: 2, sucursal: 'Sucursal Norte', stock: 25 },
        { sucursalId: 3, sucursal: 'Sucursal Sur', stock: 30 },
        { sucursalId: 4, sucursal: 'Sucursal Valle', stock: 10 },
        { sucursalId: 5, sucursal: 'Sucursal Costa', stock: 20 },
      ],
    },
    {
      id: 103,
      nombre: 'Chaqueta Denim',
      categoria: 'Chaquetas',
      stocks: [
        { sucursalId: 1, sucursal: 'Matriz – Centro', stock: 12 },
        { sucursalId: 2, sucursal: 'Sucursal Norte', stock: 7 },
        { sucursalId: 3, sucursal: 'Sucursal Sur', stock: 14 },
        { sucursalId: 4, sucursal: 'Sucursal Valle', stock: 6 },
        { sucursalId: 5, sucursal: 'Sucursal Costa', stock: 9 },
      ],
    },
  ];

  getEmpresa(): Empresa {
    return this.empresa;
  }

  getProductos(): Producto[] {
    return this.productos;
  }

  getStockTotal(): number {
    return this.productos
      .flatMap(p => p.stocks)
      .reduce((acc, s) => acc + s.stock, 0);
  }
}