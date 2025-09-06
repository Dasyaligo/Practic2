import React from 'react';
import { useApp } from './ContextForApp';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const { addToCart } = useApp();
    const navigate = useNavigate();

    const handleAddToCart = () => {
        addToCart(product);
        navigate('/cart');
    };

    return (
        <div className="product-card">
            <img src={product.image} alt={product.name} className="product-image" />
            <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-footer">
                    <span className="product-price">{product.price.toLocaleString()} ₽</span>
                    <button onClick={handleAddToCart} className="add-to-cart-btn">
                        В корзину
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;