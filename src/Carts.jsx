import React from 'react';
import { useApp } from './ContextForApp';

const CartItem = ({ item }) => {
    const { removeFromCart, updateQuantity } = useApp();

    return (
        <div className="cart-item">
            <img src={item.image} alt={item.name} className="cart-item-image" />
            <div className="cart-item-details">
                <h4>{item.name}</h4>
                <p className="cart-item-price">{item.price.toLocaleString()} ₽</p>
            </div>
            <div className="cart-item-controls">
                <div className="quantity-controls">
                    <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="quantity-btn"
                    >
                        -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="quantity-btn"
                    >
                        +
                    </button>
                </div>
                <button 
                    onClick={() => removeFromCart(item.id)}
                    className="remove-btn"
                >
                    Удалить
                </button>
            </div>
        </div>
    );
};

export default CartItem;