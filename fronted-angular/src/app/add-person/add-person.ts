import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Person } from '../person.model';
import { PersonService } from '../person';

@Component({
  selector: 'app-add-person',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-person.html',
  styleUrl: './add-person.css',
})
export class AddPersonComponent implements OnInit {
  person: Person = {
    address: {},
  };

  isEditMode = false;
  index: number | null = null;
  error?: string;

  constructor(
    private personService: PersonService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const idParam = params.get('id');

      if (idParam !== null) {
        // tryb EDIcji – ścieżka /edit/:id
        this.isEditMode = true;
        this.index = Number(idParam);
        this.loadPerson(this.index);
      } else {
        // tryb DODAwAnia – ścieżka /add
        this.isEditMode = false;
        this.index = null;
        this.person = { address: {} };
      }
    });
  }

  private loadPerson(index: number): void {
    this.personService.getByIndex(index).subscribe({
      next: (person) => {
        this.person = person ?? { address: {} };
        if (!this.person.address) {
          this.person.address = {};
        }
      },
      error: () => {
        this.error = 'Nie udało się wczytać danych osoby.';
      },
    });
  }

  save(): void {
    if (this.isEditMode && this.index !== null) {
     
      this.personService.update(this.index, this.person).subscribe({
        next: () => this.router.navigate(['/']),
        error: () => {
          this.error = 'Nie udało się zaktualizować osoby.';
        },
      });
    } else {
     
      this.personService.add(this.person).subscribe({
        next: () => this.router.navigate(['/']),
        error: () => {
          this.error = 'Nie udało się dodać osoby.';
        },
      });
    }
  }
}
