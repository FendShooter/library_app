import Admin from './models/Admin.js';
import {Book} from './models/Book.js';
import Member from './models/Member.js';

const userSwitcher = document.getElementById('userSwitcher');
const viewText = document.getElementById('view');
const addBookSection = document.getElementById('addBookSection');
const borrowedSection = document.getElementById('borrowedSection');
const bookForm = document.getElementById('bookForm');

let currentUser = new Member('john', 'john@email.com');
userSwitcher.addEventListener('change', function (event) {
  const selected = event.target.value;
  currentUser =
    selected === 'admin'
      ? new Admin('Alice', 'alice@email.com')
      : new Member('john', 'john@email.com');
  viewText.textContent =
    selected === '' ? '' : `${currentUser?.name} (${selected})`;
  addBookSection.style.display = selected === 'admin' ? 'block' : 'none';
  borrowedSection.style.display = selected === 'member' ? 'block' : 'none';
});

addBookSection.style.display = 'none';
borrowedSection.style.display = 'none';

bookForm.addEventListener('submit', addBook);

async function addBook(event) {
  event.preventDefault();
  const title = document.getElementById('title').value;
  const author = document.getElementById('author').value;
  const genre = document.getElementById('genre').value;
  try {
    if (title.trim() === '' || author.trim() === '' || genre.trim() === '') {
      throw new Error('empty field');
    }
    const book = new Book(title, author, genre);

    bookForm.reset();
  } catch (error) {
    console.log(error);
    throw Error(error.message);
  }
}
