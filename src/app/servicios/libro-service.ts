import { inject, Injectable } from '@angular/core';
import { LIBROS } from '../data/libros';
import { Libro } from '../modelos/libro';
import { Observable, of } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';
import { API_URL } from '../api';

@Injectable({
  providedIn: 'root',
})
export class LibroService {
  private http = inject(HttpClient);
  
  // listar
  listar(terminoBusqueda:string = ''):Observable<Libro[]>{
    const temp = terminoBusqueda.toLowerCase();
    let params = new HttpParams();
    if(temp){
      params = params.set('q', temp);
    }
    
    return this.http.get<Libro[]>(`${API_URL}/libros`, {params});
  }

  obtener(id:number):Observable<Libro> {
    return this.http.get<Libro>(`${API_URL}/libros/${id}`);
  }

}
