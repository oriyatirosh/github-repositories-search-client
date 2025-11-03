import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Repository, RepositoryResponse } from '../models/repository.model';

@Injectable({
  providedIn: 'root',
})
export class RepositoriesService {
  private base = 'https://localhost:44389/api/Repositories';
  constructor(private http: HttpClient) {}
  search(query: string): Observable<RepositoryResponse[]> {
    return this.http.get<RepositoryResponse[]>(
      `${this.base}/search?q=${encodeURIComponent(query)}`
    );
  }
}
