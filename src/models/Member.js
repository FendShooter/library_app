import User from './User.js';
const borrowedMap = new Map();
class Member extends User {
  constructor(name, email) {
    super(name, email);
    const borrowedFromStorage =
      JSON.parse(localStorage.getItem('borrowedBooks')) || [];
  }

  getRole() {
    return 'Member';
  }

  borrowBook(book) {
    return (book.isAvailable = false);
  }
  returnBook(bookId) {}
}

export default Member;
