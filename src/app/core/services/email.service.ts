import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Repository } from '../models/repository.model';

@Injectable({
  providedIn: 'root',
})
export class EmailService {
  private base = 'https://localhost:44389/api/Email';
  constructor(private http: HttpClient) {}
  sendRepositoryEmail(to: string, repo: Repository): Observable<any> {
    const body = {
      To: to,
      Repository: repo,
    };
    return this.http.post(`${this.base}/send`, body, {
      withCredentials: true,
    });
  }
}
