import { Component, computed, inject, signal } from '@angular/core';
import { LibroCard } from '../libro-card/libro-card';
import { Libro } from '../../modelos/libro';
import { LIBROS } from '../../data/libros';
import { LibroService } from '../../servicios/libro-service';
import { PrestamoService } from '../../servicios/prestamo-service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-libro-lista',
  imports: [LibroCard],
  templateUrl: './libro-lista.html',
  styleUrl: './libro-lista.css',
})
export class LibroLista {

  private libroService = inject(LibroService); // inyeccion de dependencias
  private prestamoService = inject(PrestamoService);

  protected libros = signal<Libro[]>([]);
  protected terminoBusqueda = signal('');
  protected borrador = signal('');
  protected cargando = signal(false);
  protected error = signal(false);
  protected aviso = signal<Aviso|null>(null);

  constructor() { // lo primero a cargar cuando el componente sea visible
    this.cargar();
  }

  // Pide los libros al servicio
  private cargar():void {
    this.cargando.set(true);
    this.error.set(false);
    this.libroService.listar(this.terminoBusqueda()).subscribe({
      next: (librosBackend) => {
        this.libros.set(librosBackend);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set(true);
        this.cargando.set(false);
      },
      
    });
  }

  protected alEscribir(evento:Event):void {
    this.borrador.set((evento.target as HTMLInputElement).value);
  }
  
  protected alBuscar():void {
    this.terminoBusqueda.set(this.borrador().trim());
    this.cargar();
  }

  protected alSolicitar(libro:Libro):void {
    // Actualizar las copias disponibles
    this.prestamoService.solicitar(libro).subscribe({
      next: () => {
        this.aviso.set({tipo: 'ok', texto: `Solicitaste «${libro.titulo}».`});
        this.cargar();
      },
      error: (e:HttpErrorResponse) => {
        this.aviso.set({
          tipo: 'error', 
          texto: e.status === 409?'Ya no quedan copias de este libro':'No se pudo registrar el prestamo'
        })
      }
    });
  }
}

interface Aviso {
  tipo: 'ok' | 'error';
  texto:string;
}
