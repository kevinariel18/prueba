import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-empresa-info',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './empresa-info.html'
})
export class EmpresaInfoComponent {
  empresa = {
    nombre: 'Fashion Trends',
    ruc: '1234567890',
    direccion: 'Av. Central 123, Ciudad',
    telefono: '555-1234',
    email: 'contacto@fashiontrends.com',
    sucursales: [
      { nombre: 'Sucursal 1', direccion: 'Av. Norte 45' },
      { nombre: 'Sucursal 2', direccion: 'Calle Sur 23' },
      { nombre: 'Sucursal 3', direccion: 'Plaza Central 7' }
    ]
  };
}
