import React from 'react';
import logo from '../../assets/Library.svg'


const Footer = () => {
    return (
        <footer>
            <div className="container">
                <div className="row row__coloum">
                  <Link to="/">
                  <figure className="footer__logo">
                    <img src={logo} class="footer__logo--img" alt="" />
                  </figure>
                  </Link>
                  <div className="footer__list">
                    <Link to="/" className="footer__link">
                    Home
                    </Link>
                    <span className="footer__link no-cursor">About</span> 
                    <Link to="/books" className="footer__link">
                    Books
                    </Link>
                    <Link to="/cart" className="footer__link">
                    Cart
                    </Link>
                  </div>
                  <div className="footer__copyright">Copyright &copy; 2021 Library</div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
