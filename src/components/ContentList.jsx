import React from 'react'

export default function ContentList({books}) {
    if (books.length === 0) {
        return <h2>ამჟამად სია ცარიელია</h2>;
      }
  return (
    <div className='flex gap-5'>
         {books.map((book) => (
        <div key={book.id} >
          <h2>{book.title}</h2>

          <p>{book.author}</p>

          <p>{book.rating}</p>
          {book.rating >= 8 && <span className="bg-green-500 text-white px-2 py-1 rounded">Top Rated</span>}
        </div>
      ))}
    </div>
  )
}
