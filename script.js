console.log("My Library App is running!");
const myLibrary = [];

function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}
const book1 = new Book("Atomic Habits", "James Clear", 320, false);
const book2 = new Book("The Alchemist", "Paulo Coelho", 208, true);
console.log(book1);
console.log(book2);
function addBookToLibrary(title, author, pages, read) {
    const newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
}
addBookToLibrary("Atomic Habits", "James Clear", 320, false);
addBookToLibrary("The Alchemist", "Paulo Coelho", 208, true);
addBookToLibrary("Du'aa Jiraatu", "Waadaa Bultii", 180, true)

console.log(myLibrary);
function displayBooks() {
    const bookList = document.querySelector("#book-list");
    bookList.innerHTML = "";
    for (const book of myLibrary) {
       const card = document.createElement("div");
       card.dataset.id = book.id;
       card.textContent = `${book.title} by ${book.author} - ${book.pages} pages - ${book.read ? "Read" : "Not Read"}`;
       bookList.appendChild(card);
       card.classList.add("book-card");
       const removeBtn = document.createElement("button");
       removeBtn.textContent = "Remove";
       card.appendChild(removeBtn);
       removeBtn.addEventListener("click", () => {
       const bookId = card.dataset.id;

      const bookIndex = myLibrary.findIndex(book => book.id === bookId);

      myLibrary.splice(bookIndex, 1);

      displayBooks();
});
                                 };                             
}
const newBookBtn = document.querySelector("#new-book-btn");
const bookDialog = document.querySelector("#book-dialog");
newBookBtn.addEventListener("click", () => {
    bookDialog.showModal();
}); 
console.log(newBookBtn);
console.log(bookDialog);
const bookForm = document.querySelector("#book-form");

bookForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = document.querySelector("#title").value;
    const author = document.querySelector("#author").value;
    const pages = Number(document.querySelector("#pages").value);
    const read = document.querySelector("#read").checked;

    addBookToLibrary(title, author, pages, read);

displayBooks();

bookDialog.close();
});