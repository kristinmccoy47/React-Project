import './App.css';
import Nav from './components/Nav' 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'; 
import Footer from './components/ui/Footer';
import {BrowserRouter as Router, Route,} from  "react-router-dom"
import Home from './components/ui/pages/Home';
import Books from './components/ui/pages/Books';
import { books } from './data';
import BooksInfo from "./components/ui/pages/BookInfo";
import Cart from './components/ui/pages/Cart';
import { useState, useEffect } from 'react';

function App() {
const [cart, setCart] = useState([]);

function addToCart(book) {
  setCart([...cart, {...book, quantity: 1}]);
}

function changeQuantity(book, quantityq) {
  setCart(
    cart.map((item) =>
      item.id === book.id
        ? {
            ...item,
            quantity: quantityq
          }
        : item
    )
  );
}

function removeItem(item) {
  setCart(cart.filter((book) => book.id !== item.id));
}

function numberOfItems() {
  let counter = 0;
  cart.forEach((item) => {
    counter += item.quantity;
  });
  return counter;
}

useEffect(() => {
  console.log(cart);
}, [cart]);

  return (
    <Router>
    <div className="App">
      <Nav numberOfItems={numberOfItems()} />
       <Route path="/" exact component={<Home />} />
       <Route path="/books" render={() => <Books books={books}/>} />
       <Route path="/book/:id" render={() => <BooksInfo books={books} addToCart={addToCart} />} />
       <Route path="/cart" 
       render={() => 
       <Cart 
       books={books} 
       cart={cart} 
       changeQuantity={changeQuantity} 
       removeItem={removeItem} />} 
       />
   <Footer />
    </div>
    </Router>
  );
}

export default App;

