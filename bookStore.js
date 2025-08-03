console.log(`JS is connected`);

let bookStore = [];

class Book {
    constructor(name,auther,isRead){
        this.name = name,
        this.auther = auther,
        this.isRead = isRead
    }
    readStatus() {
        this.isRead=!this.isRead;
    }

    info() {
        return(`${this.name} of ${this.auther} - is ${this.isRead ? "Read" : "Not Read"}`)
    }

}

const addBook = () => {
const bookName = document.getElementById("inpt-book").value.trim();
const autherName = document.getElementById("inpt-auther").value.trim();
const isRead = confirm("Have you read this book");

const bookDetails = new Book (bookName,autherName,isRead);
bookStore.push(bookDetails);
document.getElementById("inpt-book").value="";
document.getElementById("inpt-auther").value="";

};

const showBook = () => {
              const output =  document.getElementById("show");
              output.innerHTML ="";
    if(bookStore.length == 0){
        output.innerText = `PLEASE ADD A BOOK TO VIEW `;
    } else {
        bookStore.forEach((book,index)=>{
          const para = document.createElement("p");
          para.innerText = `${index+1}. ${book.info()}`
          output.appendChild(para)
        });
    }
};