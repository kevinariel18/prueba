import { Component } from '@angular/core';
import { EmpresaInfoComponent } from './components/empresa-info/empresa-info';
import { ProductosComponent } from './components/productos/productos';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EmpresaInfoComponent, ProductosComponent],
  template: `
    <h1>Sistema de Inventario - Fashion Trends</h1>
    <app-empresa-info></app-empresa-info>
    <app-productos></app-productos>
  `
})
export class AppComponent {}
