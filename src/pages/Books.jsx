import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const Books = () => {
  const [books, setBooks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("data")) || [];
    } catch {
      return [];
    }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("inc");
  const [languages, setLanguages] = useState("all");
  const searchRef = useRef(null);

  useEffect(() => {
    const getBooks = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(
          "https://openlibrary.org/search.json?q=harry+potter&limit=100"
        );
        const docs = response.data?.docs ?? [];
        setBooks(docs);
        localStorage.setItem("data", JSON.stringify(docs));
      } catch (err) {
        setError(err.message || "Failed to fetch books");
      } finally {
        setLoading(false);
      }
    };

    getBooks();
  }, []);

  if (loading) {
    return <h1>Loading books...</h1>;
  }

  if (error && books.length === 0) {
    return <h1>Error: {error}</h1>;
  }

  const changeLanguages = [];
  books.forEach((book) => {
    book.language?.forEach((lang) => {
      if (!changeLanguages.includes(lang)) {
        changeLanguages.push(lang);
      }
    });
  });

  const filteredBooks = books
    .filter((book) =>
      book.title?.toLowerCase().trim().includes(search.toLowerCase().trim())
    )
    .filter(
      (book) => languages === "all" || book.language?.includes(languages)
    );

  const sortedBooks = [...filteredBooks].sort((a, b) => {
    if (sort === "all") return 0;
    const yearA = a.first_publish_year ?? (sort === "inc" ? Infinity : -Infinity);
    const yearB = b.first_publish_year ?? (sort === "inc" ? Infinity : -Infinity);
    return sort === "inc" ? yearA - yearB : yearB - yearA;
  });

  const handleSearch = () => {
    setSearch(searchRef.current?.value ?? "");
  };

  return (
    <div>
      <h1>Books</h1>

      <div className="inp">
        <input
          ref={searchRef}
          type="text"
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="Search book..."
        />
        <button type="button" onClick={handleSearch}>
          Search...
        </button>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="all">Default Order</option>
          <option value="inc">Year Sort ⬆️</option>
          <option value="dec">Year Sort ⬇️</option>
        </select>

        <select value={languages} onChange={(e) => setLanguages(e.target.value)}>
          <option value="all">ALL LANGUAGES</option>
          {changeLanguages.map((lang) => (
            <option key={lang} value={lang}>
              {lang.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      {sortedBooks.length === 0 ? (
        <h1>No books found.</h1>
      ) : (
        <div>
          {sortedBooks.map((book) => {
            const id = book.key?.split("/").filter(Boolean).pop();

            return (
              <div key={book.key || id} className="cardlar">
                <Link to={`/books/${id}`}>
                  <div className="card">
                    {book.cover_i}
                    <h2>{book.title}</h2>
                    <section className="card" style={{ maxWidth: "320px" }}>
  <img src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`} className="card-img-top" alt="..." />

  <div className="card-body">
    <h4 className="card-title">Card title</h4>

    <p className="card-text">
      Some quick example text to build on the card title and make up the bulk
      of the cards content.
    </p>

    <a href="#" className="btn-solid theme-primary">
      Go somewhere
    </a>
  </div>
</section>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Books;