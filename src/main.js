import Admin from './models/Admin.js';
import {Book} from './models/Book.js';
import Member from './models/Member.js';
import {LibrarySystem} from './services/LibraryServices.js';
const library = new LibrarySystem();
const userSwitcher = document.getElementById('userSwitcher');
const viewText = document.getElementById('view');
const addBookSection = document.getElementById('addBookSection');
const borrowedSection = document.getElementById('borrowedSection');
const bookForm = document.getElementById('bookForm');
const errorMessage = document.getElementById('errorMessage');
const availableSection = document.getElementById('availableSection');
const bookList = document.getElementById('bookList');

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
  renderBooks();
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
      throw new Error(`Fields can't be empty`);
    }
    const book = new Book(title, author, genre);
    library.addBook(book);
    renderBooks();
    bookForm.reset();
  } catch (error) {
    errorMessage.textContent = error.message;
    console.error(error);
    // throw Error(error.message);
  }
}

function renderBooks() {
  bookList.innerHTML = '';
  const allBooks = library.getAllBooks();
  allBooks.forEach((book) => {
    const liElm = document.createElement('li');
    let controls;
    if (currentUser.getRole() === 'Member' && book.isAvailable) {
      controls = `<button class="bg-green-500 text-white px-3 py-1 ml-7 rounded" data-action="borrow" data-id="${book.id}" id="btn-borrow">Borrow</button>`;
    } else if (currentUser.getRole() === 'Admin') {
      controls = `<span>${book.isAvailable ? 'Available' : 'Borrowed'}</span>`;
    }
    liElm.innerHTML = `
    <div class="flex gap-1 ">
    <strong>${book.title} </strong> 
    <p class="flex-9"> by ${book.author}</p>
     <em>(${book.genre})</em>
    </div>
    ${controls}
    `;
    liElm.className =
      'bg-white p-4 rounded shadow flex justify-between items-center';

    bookList.appendChild(liElm);
  });
}

const btnBorrow = document.getElementById('btn-borrow');

bookList.addEventListener('click', (e) => {
  let currentTarget = e.target;
  if (currentTarget.tagName === 'BUTTON') {
    const id = currentTarget.getAttribute('data-id');
    const action = currentTarget.getAttribute('data-action');
    const book = library.getBookById(id);
    if (
      action === 'borrow' &&
      currentUser.getRole() === 'Member' &&
      book.isAvailable
    ) {
      currentUser.borrowBook(book);
      renderBooks();
    }
  }
});
