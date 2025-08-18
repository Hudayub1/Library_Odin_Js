const myLibrary = [];

class Book {
    constructor (title, author, pages, read = false) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.read = read
    }
  }

// class ReadInstance extends Book {
//     constructor(read) {
//     super(id, title, author, pages)
//     this.read = read
//     }
//   }

function addBookToLibrary(title, author, pages, read) {
  const book = new Book(title, author, pages, read);
  myLibrary.push(book);
  displayBooks();
}
    


function displayBooks() {
    clearBooks()

    myLibrary.forEach((book) => {
        const bookCard = document.createElement('div');
        bookCard.classList.add('book-card');
        bookCard.innerHTML = `
            <button class="remove-btn" data-id="${book.id}">X</button>
            <h3>${book.title}</h3>
            <p>Author: ${book.author}</p>
            <p>Pages: ${book.pages}</p>
            <button class="toggle-read-btn">Read: ${book.read ? 'Yes' : 'No'}</button>
        `;
        const bookContainer = document.getElementById('book-container');
        bookContainer.appendChild(bookCard);

        // remove obj from array
        const removeBtn = bookCard.querySelector('.remove-btn')
        removeBtn.addEventListener('click', () => {
            removeBook(book.id)
            displayBooks()
        });

        // ✅ toggle read status button
        const toggleBtn = bookCard.querySelector('.toggle-read-btn');
        toggleBtn.addEventListener('click', () => {
        book.read = !book.read; // flip true/false
        displayBooks(); // re-render UI with new state
    });
    })
        
    };


function clearBooks() {
    const bookContainer = document.getElementById('book-container');
    bookContainer.innerHTML = '';
}

function removeBook(bookId) {
  // Find the book index in the array
  const index = myLibrary.findIndex((book) => book.id === bookId);
  
  if (index !== -1) { // a bit confused why have to minus 1
    myLibrary.splice(index, 1); 
    displayBooks();             
  }
}


// function addBookButton() {
    
//     const addBookButton = document.querySelector('.add-book');
//     const dialog = document.getElementById('form-container');
//     const bookForm = document.getElementById('book-form');
//     addBookButton.addEventListener('click', () => {
//         dialog.showModal()
//         bookForm.reset()
        
//     });
//     bookForm.addEventListener('submit', (e) => {
//         e.preventDefault();
//         addBookToLibrary();
//         dialog.close();
//     })
// }


function addBookButton() {
  const addBookButton = document.querySelector('.add-book');
  const dialog = document.getElementById('form-container');
  const bookForm = document.getElementById('book-form');
  const cancelBtn = document.getElementById('cancel-btn');

  // Open modal
  addBookButton.addEventListener('click', () => {
    dialog.showModal();
    bookForm.reset();
  });

//   Close modal
  cancelBtn.addEventListener('click', () => {
    dialog.close();
  });


   // Handle form submission
  bookForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const pages = document.getElementById('pages').value;
    const read = false; // default, or add checkbox later

    addBookToLibrary(title, author, pages, read);
    dialog.close();
  });

   // Close modal if user clicks outside
  dialog.addEventListener('click', (e) => {
    const rect = dialog.getBoundingClientRect();
    if (
      e.clientX < rect.left || 
      e.clientX > rect.right || 
      e.clientY < rect.top || 
      e.clientY > rect.bottom
    ) {
      dialog.close();
    }
  });
}

addBookButton();
