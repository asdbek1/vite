import axios from "axios";
import { useEffect, useRef, useState } from "react";
import Loader from "./Loader";
import './index.css';

const Fetch = () => {
  const [books, setBooks] =
    useState(JSON.parse(localStorage.getItem("data"))) || [];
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

        const response = await axios.get(
          "https://openlibrary.org/search.json?q=harry+potter&limit=100",
        );

        const data = await response.data;

        setBooks(data.docs);
        localStorage.setItem("data", JSON.stringify(data.docs));
        setLoading(false)
      } catch (error) {
        console.log(error.message);
      } finally {
        console.log("The end");
        setLoading(false);
      }
    };

    getBooks();
  }, []);

  return (
    <div>

      <h1 className="p">Kitoblar ro'yxati</h1>

      {loading && <Loader />}

      {error && <p>{error}</p>}

      <div className="main">
        <div className="controls">

          <input
            className="input-value"
            type="text"
            placeholder="Qidiring..."
            value={search}

          />

          <select
            className="filter"
            value={languages}

          >
            <option value="all">All</option>
            <option value="eng">English</option>
            <option value="rus">Russian</option>
            <option value="fre">French</option>
          </select>

          <select
            className="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Saralash</option>
            <option value="past-rating">Eski kitoblar</option>
            <option value="tepa-rating">Yangi kitoblar</option>
          </select>

        </div>
      </div>

      <div className="box">

        {books.map((item, i) => (
          <div className="card" key={i}>
            <h2>{item.title}</h2>
            <h2>{item.languages}</h2>

            <h2>{item.first_publish_year}</h2>

          </div>
        ))}

      </div>

    </div>
  )
};


export default Fetch