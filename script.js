class Book {
	constructor(author, title, pages, status) {
		this.author = author;
		this.title = title;
		this.pages = pages;
		this.status = status;
		this.createdAt = Date.now();
		this.color = `rgb(${random()}, ${random()}, ${random()})`;
	}
	
	isRead() { 
		this.status = this.status === 'read' ? 'not read' : 'read';
	}
}

const writeToStorage = () => localStorage.setItem('library', JSON.stringify(library));

const library = JSON.parse(localStorage.getItem('library')) || [];

const clearInput = () => document.querySelector('.search input').value = '';

let currentView = library;

library.forEach(book => {
    Object.setPrototypeOf(book, Book.prototype);
});

const random = () => Math.floor(Math.random() * 256);

function renderLibrary() {
	document.querySelector('.shelf').replaceChildren();
	currentView.forEach(book => {
		document.querySelector('.shelf').appendChild(createBookElement(book));
	});
}

function createBook(author, title, pages, status) {
	const book = new Book(author, title, pages, status);
	library.push(book);
	return book;
}

function removeBook(book) {
	const idx = library.indexOf(book);
	if (idx !== -1) {
		library.splice(idx, 1);
	}
}

function createBookElement(book) {
	const newBook = document.createElement('div');
	newBook.style.backgroundColor = book.color;
	newBook.classList.add('book');
	
	const author = document.createElement('p');
	author.textContent = book.author;
	
	const title = document.createElement('p');
	title.textContent = book.title;
	
	const pages = document.createElement('p');
	pages.textContent = '- ' + book.pages + ' -';
	
	const status = document.createElement('button');
	status.textContent = book.status;
	
	const remove = document.createElement('button');
	remove.textContent = 'remove';
	
	newBook.append(author, title, pages, status, remove);
	
	status.addEventListener('click', () => {
		book.isRead();
		writeToStorage();
		status.textContent = book.status;
	});
	
	remove.addEventListener('click', () => {
		removeBook(book);
		writeToStorage();
		clearInput();
		currentView = library;
		renderLibrary();
	});
	
	return newBook;
}

function getFields() {
	const author = document.querySelector('.author').value;
	const title = document.querySelector('.title').value;
	const pages = +document.querySelector('.pages').value;
	const status = document.querySelector('.status').value;
	const form = document.querySelector('form');
	
	return {author, title, pages, status, form};
}

document.querySelector('form').addEventListener('submit', (e) => {
	e.preventDefault();
	
	const {author, title, pages, status, form} = getFields();

	const book = createBook(author, title, pages, status);
	
	writeToStorage();
	
	renderLibrary();

	form.reset();
});

//~ --------------------------- Searching -------------------------------------

document.querySelector('.search input').addEventListener('input', () => {
	const input = document.querySelector('.search input');
	const query = input.value.trim().toLowerCase();
	
	if (!query) {
		currentView = library;
    renderLibrary();
    return;
	};
	
	currentView = library.filter(book => 
									 book.author.toLowerCase().includes(query) ||
											book.title.toLowerCase().includes(query));
																		 
	renderLibrary();							
});

//~ ----------------------------- Sorting -------------------------------------

document.querySelector('.sort .byAuthorBtn').addEventListener('click', () => {
	currentView = currentView.toSorted((a,b) => a.author.localeCompare(b.author));
	renderLibrary();
});

document.querySelector('.sort .byTitleBtn').addEventListener('click', () => {
	currentView = currentView.toSorted((a,b) => a.title.localeCompare(b.title));
	renderLibrary();
});

document.querySelector('.sort .byDefaultBtn').addEventListener('click', () => {
	currentView = currentView.toSorted((a,b) => a.createdAt - b.createdAt);
	renderLibrary();
});

//~ ---------------------------- Rendering ---------------------------------------

clearInput();
renderLibrary();
