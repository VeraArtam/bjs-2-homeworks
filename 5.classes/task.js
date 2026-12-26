"use strict";

class PrintEditionItem {
	constructor(name, releaseDate, pagesCount) {
		this.name = name;
		this.releaseDate = releaseDate;
		this.pagesCount = pagesCount;
		this._state = 100;
		this.type = null;
	}

	fix() {
		this.state = this.state * 1.5;
	}

	set state(newState) {
		if (newState < 0) {
			this._state = 0;
		} else if (newState > 100) {
			this._state = 100;
		} else {
			this._state = newState;
		}
	}

	get state() {
		return this._state;
	}
}

class Magazine extends PrintEditionItem {
	constructor(name, releaseDate, pagesCount) {
		super(name, releaseDate, pagesCount);
		this.type = "magazine";
	}
}

class Book extends PrintEditionItem {
	constructor(author, name, releaseDate, pagesCount) {
		super(name, releaseDate, pagesCount);
		this.author = author;
		this.type = "book";
	}
}

class NovelBook extends Book {
	constructor(author, name, releaseDate, pagesCount) {
		super(author, name, releaseDate, pagesCount);
		this.type = "novel";
	}
}

class FantasticBook extends Book {
	constructor(author, name, releaseDate, pagesCount) {
		super(author, name, releaseDate, pagesCount);
		this.type = "fantastic";
	}
}

class DetectiveBook extends Book {
	constructor(author, name, releaseDate, pagesCount) {
		super(author, name, releaseDate, pagesCount);
		this.type = "detective";
	}
}

class Library {
	constructor(name) {
		this.name = name;
		this.books = [];
	}

	addBook(book) {
		if (book.state > 30) {
			this.books.push(book);
		}
	}

	findBookBy(type, value) {
		const found = this.books.find(book => book[type] === value);
		return found || null;
	}

	giveBookByName(bookName) {
		const index = this.books.findIndex(book => book.name === bookName);
		if (index === -1) {
			return null;
		}
		return this.books.splice(index, 1)[0];
	}
}

// --- Тестовый сценарий ---

// 1. Создаём библиотеку
const library = new Library("Районная библиотека");
console.log("1. Библиотека создана: ", library.name);

// 2. Добавляем несколько изданий разных типов
const novel = new NovelBook("Меч Предназначения", "А. Сапковский", 1992, 384);
novel.state = 80;

const fantastic = new FantasticBook("Властелин колец", "Джон Толкин", 1954, 2093);
fantastic.state = 90;

const detective = new DetectiveBook("Убийство в Восточном экспрессе", "Агата Кристи", 1934, 256);
detective.state = 70;

const magazine = new Magazine("Наука и жизнь", 2020, 64);
magazine.state = 60;

library.addBook(novel);
library.addBook(fantastic);
library.addBook(detective);
library.addBook(magazine);

console.log("2. Добавлено изданий: ", library.books.length); // 4

// 3. Ищем книгу 1919 года, или создаём её при необходимости
let book1919 = library.findBookBy("releaseDate", 1919);
if (!book1919) {
	book1919 = new NovelBook("Таинственный остров", "Жюль Верн", 1919, 500);
	book1919.state = 85;
	library.addBook(book1919);
	console.log("3. Книга 1919 года не найдена — создана и добавлена: ", book1919.name);
} else {
	console.log("3. Книга 1919 года найдена: ", book1919.name);
}
console.log("Всего изданий: ", library.books.length); // 5

// 4. Выдаём любую книгу
const givenBook = library.giveBookByName("Меч Предназначения");
console.log("4. Выдана книга: ", givenBook.name);
console.log("Осталось в библиотеке: ", library.books.length); // 4

// 5. Повреждаем выданную книгу
givenBook.state = 20;
console.log("5. Книга повреждена, состояние: ", givenBook.state); // 20

// 6. Восстанавливаем выданную книгу
givenBook.fix(); // 20 * 1.5 = 30
console.log("6. Книга восстановлена, состояние: ", givenBook.state); // 30

// 7. Пытаемся добавить восстановленную книгу обратно
library.addBook(givenBook);
console.log("7. Попытка вернуть книгу (state = 30, не > 30): ");
console.log("Изданий в библиотеке: ", library.books.length); // 4 — не добавилась

// Дополнительно: восстановим ещё раз и попробуем снова
givenBook.fix(); // 30 * 1.5 = 45
console.log("После ещё одного fix(): state = ", givenBook.state); // 45
library.addBook(givenBook);
console.log("После повторной попытки изданий: ", library.books.length); // 5 — добавилась