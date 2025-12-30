import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Person } from './person.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PersonService {
  // backend people na porcie 53762:
  private readonly API_URL = 'http://localhost:53762/api/people';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Person[]> {
    return this.http.get<Person[]>(this.API_URL);
  }

  getByIndex(index: number): Observable<Person> {
    return this.http.get<Person>(`${this.API_URL}/${index}`);
  }

  add(person: Person): Observable<Person> {
    return this.http.post<Person>(this.API_URL, person);
  }

  update(index: number, person: Person): Observable<void> {
    return this.http.put<void>(`${this.API_URL}/${index}`, person);
  }

  delete(index: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${index}`);
  }
}
