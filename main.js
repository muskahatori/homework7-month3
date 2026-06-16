// Задание 1: Класс Person
class Person {
  constructor(name, surname) {
    this.name = name;
    this.surname = surname;
  }

  print() {
    console.log(`Имя: ${this.name}, Фамилия: ${this.surname}`);
  }
}

// Задание 2: Класс User, наследующий от Person
class User extends Person {
  #password;

  constructor(name, surname, password) {
    super(name, surname);
    this.#password = password;
  }

  print() {
    const input = prompt("Введите пароль:");
    if (input === this.#password) {
      super.print();
    } else {
      console.log("Неверный пароль. Доступ запрещён.");
    }
  }
}

const person = new Person("Мусака", "Хатори");
person.print(); 

const user = new User("Джон", "Доуи", "qwerty123");
user.print(); 
