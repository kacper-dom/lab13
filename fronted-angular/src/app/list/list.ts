import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Person } from '../person.model';
import { PersonService } from '../person';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class ListComponent implements OnInit {
  persons: Person[] = [];
  error?: string;
  loaded = false; // <- wiemy, kiedy już próbowaliśmy wczytać

  constructor(private personService: PersonService) {}

  ngOnInit(): void {
    this.loadPersons();
  }

  loadPersons(): void {
    this.loaded = false;
    this.personService.getAll().subscribe({
      next: (persons) => {
        this.persons = persons;
        this.error = undefined;
        this.loaded = true;
      },
      error: (err) => {
        console.error('Błąd przy getAll', err);
        this.error = 'Nie udało się wczytać listy osób.';
        this.loaded = true;
      },
    });
  }

  delete(index: number): void {
    this.personService.delete(index).subscribe({
      next: () => this.loadPersons(),
      error: (err) => {
        console.error('Błąd przy delete', err);
        this.error = 'Nie udało się usunąć osoby.';
      },
    });
  }
}
