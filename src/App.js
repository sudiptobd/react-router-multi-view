import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BookProvider } from "./BookContext";
import BookList from "./BookList";
import AddBook from "./AddBook";

function App() {
  return (
      <BookProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<BookList />} />
            <Route path="/add" element={<AddBook />} />
          </Routes>
        </BrowserRouter>
      </BookProvider>
  );
}

export default App;