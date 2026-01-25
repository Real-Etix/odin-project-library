const myLibrary = [];

function Book(name,author,pages,read) {
  // the constructor...
  this.name = name;
  this.author = author;
  this.id = crypto.randomUUID();
  this.read = read;
  this.pages = pages;
};

function addBookToLibrary(name,author,pages,read) {
  // take params, create a book then store it in the array
    const newBook = new Book (name,author,pages,read);
    myLibrary.push(newBook);
};

function displayBook () {
    const container = document.getElementById('container');
    container.innerHTML = '';
    myLibrary.forEach(book => {
        const bookBox = document.createElement("div");
        bookBox.className = "book-box";

        const bookName = document.createElement("div");
        bookName.className = "book-name";
        bookName.innerText = `${book.name}`;
        const bookAuthor = document.createElement("div");
        bookAuthor.className = "book-author";
        bookAuthor.innerText = `By ${book.author}`;
        const bookPages = document.createElement("div");
        bookPages.className = "book-pages";
        bookPages.innerText = `${book.pages} Pages`;
        const bookRead = document.createElement("div");
        bookRead.className = "book-read";
        if (book.read === "on") {
            bookRead.innerText = "read";
        }else{
            bookRead.innerText = "unread";
        };
        bookBox.appendChild(bookName);
        bookBox.appendChild(bookAuthor);
        bookBox.appendChild(bookPages);
        bookBox.appendChild(bookRead);
        container.appendChild(bookBox);
    });
};

document.addEventListener("DOMContentLoaded", ()=>{
    const form = document.querySelector("#myform");
    form.addEventListener("submit",(event)=>{
        event.preventDefault();
        const formData = new FormData(event.target);
        const title = formData.get('title');
        const author = formData.get('author');
        const pages = formData.get('pages');
        const read = formData.get('read');
        addBookToLibrary(title,author,pages,read);
        displayBook();
    });
})

const dialog = document.querySelector("dialog");
const showButton = document.querySelector("dialog + button");
const closeButton = document.querySelector("dialog button");

// "Show the dialog" button opens the dialog modally
showButton.addEventListener("click", () => {
  dialog.showModal();
});

// "Close" button closes the dialog
closeButton.addEventListener("click", () => {
  dialog.close();
});

