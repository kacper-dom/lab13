package pl.kacper.people.service;

import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Service;
import pl.kacper.people.model.Person;

import java.util.ArrayList;
import java.util.List;

@Service
public class PersonService {

    private List<Person> people;

    @PostConstruct
    public void init() {
        people = new ArrayList<>();
        people.add(new Person("Marcin", "Mucha"));
        people.add(new Person("Hanna", "Mostowiak"));
    }

    public List<Person> getPeople() {
        return people;
    }

    public Person getPerson(int index) {
        if (index < 0 || index >= people.size()) {
            return null;
        }
        return people.get(index);
    }

    public void addPerson(Person person) {
        people.add(person);
    }

    public void setPerson(int index, Person person) {
        if (index >= 0 && index < people.size()) {
            people.set(index, person);
        }
    }

    public void removePerson(int index) {
        if (index >= 0 && index < people.size()) {
            people.remove(index);
        }
    }
}
