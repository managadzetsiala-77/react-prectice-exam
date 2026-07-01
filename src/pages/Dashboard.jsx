
import ContentList from '../components/ContentList';
import { useState, useMemo } from "react";



export default function Dashboard() 

{
    const books = [
        {
          id: 1,
          title: "React",
          author: "Jordan",
          rating: 9,
        },
        {
          id: 2,
          title: "JavaScript",
          author: "Brendan",
          rating: 7,
        },
        {
          id: 3,
          title: "CSS",
          author: "Chris",
          rating: 10,
        },
      ];

      const [search, setSearch] = useState("");

const filteredBooks = useMemo(() => {
  return books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );
}, [books, search]);

  return (
    <div>
      <input
  type="text"
  placeholder="Search..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>
      <ContentList books={books} />
    </div>
  )
}
