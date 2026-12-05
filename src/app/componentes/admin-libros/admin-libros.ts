import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Aviso } from '../../modelos/aviso';
import { ErrorApi } from '../../modelos/error-api';
import { Libro } from '../../modelos/libro';
import { LibroService } from '../../servicios/libro-service';

@Component({
  selector: 'app-admin-libros',
  imports: [RouterLink],
  templateUrl: './admin-libros.html',
  styleUrl: './admin-libros.css',
})
export class AdminLibros {
  private libroService = inject(LibroService);

  protected libros = signal<Libro[]>([]);
  protected cargando = signal(false);
  protected error = signal(false);
  // Si venimos del formulario, trae el aviso "se creó" o "se guardó" (ver LibroForm)
  protected aviso = signal<Aviso | null>((history.state as { aviso?: Aviso } | null)?.aviso ?? null);

  // El libro que el usuario quiere eliminar (null = no hay confirmación abierta)
  protected porEliminar = signal<Libro | null>(null);
  protected eliminando = signal(false);

  constructor() {
    this.cargar();
  }

  private cargar(): void {
    this.cargando.set(true);
    this.error.set(false);
    this.libroService.listar().subscribe({
      next: (libros) => {
        this.libros.set(libros);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set(true);
        this.cargando.set(false);
      },
    });
  }

  protected pedirConfirmacion(libro: Libro): void {
    this.aviso.set(null);
    this.porEliminar.set(libro);
  }

  protected cancelarEliminacion(): void {
    this.porEliminar.set(null);
  }

  protected confirmarEliminacion(): void {
    const libro = this.porEliminar();
    if (!libro) {
      return;
    }

    this.eliminando.set(true);
    this.libroService.eliminar(libro.id).subscribe({
      next: () => {
        this.aviso.set({ tipo: 'ok', texto: `Eliminaste «${libro.titulo}».` });
        this.terminarEliminacion();
        this.cargar(); // la tabla vuelve a mostrar lo que dice la base
      },
      error: (e: HttpErrorResponse) => {
        const cuerpo = e.error as ErrorApi | null;
        this.aviso.set({ tipo: 'error', texto: cuerpo?.mensaje ?? 'No se pudo eliminar el libro.' });
        this.terminarEliminacion();
      },
    });
  }

  private terminarEliminacion(): void {
    this.porEliminar.set(null);
    this.eliminando.set(false);
  }
}