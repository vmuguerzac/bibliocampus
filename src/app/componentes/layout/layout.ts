import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PrestamoService } from '../../servicios/prestamo-service';
import { Navbar } from '../navbar/navbar';

// La "página con barra": la barra arriba y, debajo, la pantalla de la ruta hija
@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, Navbar],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  constructor() {
    // Antes estaba en App. El Bloque 5 le agrega una condición: solo si hay sesión.
    inject(PrestamoService).cargarMios();
  }
}