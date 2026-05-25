import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookContext } from "./BookContext";

function AddBook() {
    const { books, setBooks } = useContext(BookContext);
    const navigate = useNavigate();

    const [book, setBook] = useState({
        isbn: "",
        title: "",
        author: "",
        price: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setBook({ ...book, [e.target.name]: e.target.value });
    };

    const addBook = (e) => {
        e.preventDefault();

        // Validation
        if (!book.isbn || !book.title || !book.author || !book.price) {
            setError("All fields are required");
            return;
        }

        if (isNaN(book.price) || Number(book.price) <= 0) {
            setError("Price must be a positive number");
            return;
        }

        const isbnExists = books.some(b => b.isbn === book.isbn);
        if (isbnExists) {
            setError("ISBN already exists");
            return;
        }

        // ✅ Clear error & add book
        setError("");
        setBooks([...books, { ...book, price: Number(book.price) }]);
        navigate("/");
    };

    return (
        <div>
            <h2>Add Book</h2>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <form onSubmit={addBook}>
                <input
                    name="isbn"
                    placeholder="ISBN"
                    value={book.isbn}
                    onChange={handleChange}
                /><br />

                <input
                    name="title"
                    placeholder="Title"
                    value={book.title}
                    onChange={handleChange}
                /><br />

                <input
                    name="author"
                    placeholder="Author"
                    value={book.author}
                    onChange={handleChange}
                /><br />

                <input
                    name="price"
                    placeholder="Price"
                    value={book.price}
                    onChange={handleChange}
                /><br />

                <button type="submit">Add</button>
            </form>
        </div>
    );
}

export default AddBook;
