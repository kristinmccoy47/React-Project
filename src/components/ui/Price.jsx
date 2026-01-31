import React from 'react';

const Price = ({ originalPrice, salePrice }) => {
    return (
        <div className="book__price">
            {originalPrice ? (
                <div>
                    <span className="book__price--normal">
                        ${originalPrice.toFixed(2)}
                    </span>
                    ${salePrice.toFixed(2)}
                </div>
            ) : (
                <>${salePrice.toFixed(2)}</>
            )}
        </div>
    )
}

export default Price;
