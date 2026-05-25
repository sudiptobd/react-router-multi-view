import { useContext } from "react";
import { Link } from "react-router-dom";
import { BookContext } from "./BookContext";

function BookList() {
    const { books, setBooks } = useContext(BookContext);

    const removeBook = (isbn) => {
        setBooks(books.filter(book => book.isbn !== isbn));
    };

    return (
        <div>
            <h2>Book List</h2>

            <Link to="/add">Add New Book</Link>

            <ul>
                {books.map(book => (
                    <li key={book.isbn}>
                        {book.title} | {book.author} | ${book.price}
                        <button onClick={() => removeBook(book.isbn)}>
                            Remove
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default BookList;
