import React from 'react'
import ReactDom from 'react-dom/client';
import './index.css'
import bookDetails from './booksData';
import Book from './Book'

const root = ReactDom.createRoot(document.getElementById('root'));

root.render(<BookList />);

function BookList(){
    const getBook = (given_id) => console.log(bookDetails.find(items => items.id === given_id))
    return (
        <>
            <h1>Top 5 recommended Books</h1>
            <section className="booklist">
            {
                bookDetails.map(items => <Book {...items} key={items.id} find={getBook} />)
            }
            </section>
        </>
        
    )
}