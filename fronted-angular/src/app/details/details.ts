import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Person } from '../person.model';
import { PersonService } from '../person';
import { catchError, map, of, switchMap, Observable } from 'rxjs';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class DetailsComponent {

  person$!: Observable<Person | null>;

  constructor(
    private route: ActivatedRoute,
    private personService: PersonService
  ) {
    this.person$ = this.route.paramMap.pipe(
      map((params) => Number(params.get('id'))),
      switchMap((index) => {
        if (Number.isNaN(index)) {
          return of(null);
        }
        return this.personService.getByIndex(index).pipe(
          catchError(() => of(null))
        );
      })
    );
  }
}
