import { books } from "../data.js";
import Book from "./book.jsx";

const BookList = () => {
  return (
    <>
      <ul>
        {books.map((item) => (
          <li>
            <Book {...item} />
          </li>
        ))}
      </ul>
    </>
  );
};
export default BookList;
