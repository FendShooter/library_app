import User from './User.js';

class Member extends User {
  constructor(name, email) {
    super(name, email);
    this.borrowedBooks = [];
  }

  getRole() {
    return 'Member';
  }

  borrowBook(book) {}
  returnBook(bookId) {}
}

export default Member;
