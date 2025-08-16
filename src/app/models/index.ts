export interface SucursalStock {
  sucursalId: number;
  sucursal: string;
  stock: number; 
}

export interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  stocks: SucursalStock[]; 
}

export interface Empresa {
  nombre: string;
  ruc: string;
  direccion: string;
  telefono: string;
  email: string;
  sucursales: { id: number; nombre: string; direccion: string; }[];
}