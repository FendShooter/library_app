export class Book {
  #allBooks = new Map();
  constructor(title, author, genre) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.genre = genre;
    this.isAvailable = true;
  }
  getBooks() {
    console.log(this.#allBooks);
  }
  get addBook() {
    return this.#allBooks;
  }
  set addBook(book) {
    this.#allBooks.set(book.author, book);
  }
}
