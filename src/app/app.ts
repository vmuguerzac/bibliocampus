import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LibroCard } from './componentes/libro-card/libro-card';
import { Navbar } from './componentes/navbar/navbar';
import { LibroLista } from './componentes/libro-lista/libro-lista';
import { PrestamoService } from './servicios/prestamo-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, LibroLista],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('bibliocampus');

  constructor(){
    inject(PrestamoService).cargarMios();
  }
}
