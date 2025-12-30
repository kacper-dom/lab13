package pl.kacper.people.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.CrossOrigin;
import pl.kacper.people.model.Person;
import pl.kacper.people.service.PersonService;

import java.util.List;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/people")
public class PersonRestController {

    private final PersonService service;

    public PersonRestController(PersonService service) {
        this.service = service;
    }

    @GetMapping
    public List<Person> getPeople() {
        return service.getPeople();
    }

    @GetMapping("/{index}")
    public ResponseEntity<Person> getPerson(@PathVariable int index) {
        Person person = service.getPerson(index);
        if (person == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(person);
    }

    @PostMapping
    public ResponseEntity<Person> addPerson(@RequestBody Person person) {
        service.addPerson(person);
        return new ResponseEntity<>(person, HttpStatus.CREATED);
    }

    @PutMapping("/{index}")
    public ResponseEntity<Void> updatePerson(@PathVariable int index,
                                             @RequestBody Person person) {
        Person existing = service.getPerson(index);
        if (existing == null) {
            return ResponseEntity.notFound().build();
        }
        service.setPerson(index, person);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{index}")
    public ResponseEntity<Void> deletePerson(@PathVariable int index) {
        Person existing = service.getPerson(index);
        if (existing == null) {
            return ResponseEntity.notFound().build();
        }
        service.removePerson(index);
        return ResponseEntity.noContent().build();
    }
}
