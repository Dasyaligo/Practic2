import React from 'react';
import { products } from './IphoneProduct';
import ProductCard from './ProductForCart';

const HomePage = () => {
    return (
        <div className="home-page">
            <h1>Все товары</h1>
            <div className="products-grid">
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default HomePage;