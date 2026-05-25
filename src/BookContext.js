import { createContext, useState } from "react";

export const BookContext = createContext();

export function BookProvider({ children }) {
    const [books, setBooks] = useState([
        { isbn: "111", title: "Clean Code", author: "Robert Martin", price: 40 },
        { isbn: "222", title: "Effective Java", author: "Joshua Bloch", price: 50 }
    ]);

    return (
        <BookContext.Provider value={{ books, setBooks }}>
            {children}
        </BookContext.Provider>
    );
}
