import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';   
import React, { useState, useEffect, useRef } from 'react';

const Book = ({ book, imageLoaded }) => {
    const [ img, setImg] = useState();

    const mountedRef = useRef(true);

    useEffect(() => {
        const image = new Image();
        image.src = book.url;
        image.onload = () => {
            setTimeout(() => {
                if (mountedRef.current) {
                    setImg(image);
                }
            }, 300);
        };
        return () => {
            mountedRef.current = false;
    }
    
})

  
return (
        <div className="book">
            {
                img ?
                <>
                <Link to={`/books/${book.id}`}>
               <figure className="book__img--wrapper">
                   <img src={book.url} alt="" className="book__img" onLoad={imageLoaded}/>
               </figure> 
          </Link>
           <div className="book__title">
               <Link to={`/books/${book.id}`}className="book__title--link">
               {book.title}
              </Link>
           </div> 
          <Rating rating={book.rating} />
         <Price salePrice={book.salePrice} originalPrice={book.originalPrice} 
         />
         </>
   : (
        <> 
        <div className="book__img--skeleton"></div>
        <div className=" skeleton book__title--skelton"></div>
        <div className=" skeleton book__rating--skelton"></div>
        <div className=" skeleton book__price--skelton"></div>
          </>
    )} 
    </div>
  );
};

export default Book;