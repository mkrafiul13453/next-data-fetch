import BookCard from '@/component/BookCard';
import React from 'react';

const BooksPage = async () => {
    const res = await fetch("http://localhost:5000/books",{next:{revalidate:5}});
    const books = await res.json();
    return (
        <div>
            <h1>All books : {books.length}</h1>
            <div className='grid grid-cols-3 gap-3.5'>
                {
                    books.map((book) => <BookCard key={book.id} book={book}></BookCard>)
                }
            </div>
        </div>
    );
};

export default BooksPage;