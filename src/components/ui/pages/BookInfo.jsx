import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, {useState} from 'react';
import { Link, useParams } from "react-router-dom";
import Price  from '../Price';
import Rating from '../Rating';
import Book from '../Book';

const BookInfo = ({ books, addToCart, cart }) => {
    const { id } = useParams();
    const book = books.find(book => +book.id === +id);
    const [added, setAdded] = useState(false);

    function addBookToCart(book) {
        setAdded(true);
        addToCart(book);
    }

    function bookExistOnCart () {
        const dupe = cart.find(book => book.id === +id);
    }

    return (
        <div id="books__body">
            <main id="books__main">
                <div className="books__container">
                    <div className="row">
                        <div className="book__selected--top">
                        <Link to="/books" className="book__link">
                        <FontAwesomeIcon icon="arrow-left" />
                        </Link>
                        <Link to="/book" className="book__link">
                        <h2 className="book__selected--title--top">Books</h2>
                        </Link>
                        </div>
                        <div className="book__selected">
                            <figure className="book__selected--figure">
                                <img src={book.url} alt="" className="book__selected--img"/>
                            </figure>
                            <div className="book__selected--description">
                                <h2 className="book__selected--title">{book.title}</h2>
                                <Rating rating={book.rating} />
                                <div className="book__selected--price">
                                    <Price originalPrice={book.originalPrice} salePrice={book.salePrice} />
                                </div>
                                <div className="book__summary">
                                    <div className="book__summary--title">Summary</div>
                                    <p className="book__summary--para">Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
                                        Quaerat alias, ex natus expedita neque nulla in modi dolore 
                                        doloremque nisi voluptatem eaque reprehenderit hic, aliquid non, 
                                        consectetur molestias nemo necessitatibus!
                                    </p>
                                    <p className="book__summary--para">Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
                                        Quaerat alias, ex natus expedita neque nulla in modi dolore 
                                        doloremque nisi voluptatem eaque reprehenderit hic, aliquid non, 
                                        consectetur molestias nemo necessitatibus!
                                    </p>
                                </div>
                                {bookExistOnCart() ? (
                                    <Link to={`/cart`} className="book__link">
                                        <button className="btn">Checkout</button>
                                    </Link>
                                ) : (
                                    <button className="btn" onClick={() => addBookToCart(book)}>
                                        Add to Cart
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className="books__container">
                    <div className="row">
                      <div className="book__selected--top">
                        <h2 className="book__selected--title--top">
                            Recommended Books
                        </h2>
                        </div> 
                        <div className="books">
                        {books
                        .filter((book) => book.rating === 5 && +book.id !== +id)
                        .map(book => <Book book={book} key={book.id} />)
                        }
                    </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

    export default BookInfo;