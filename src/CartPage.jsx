import React from 'react';
import { useApp } from './ContextForApp';
import CartItem from './Carts';
import { Link } from 'react-router-dom';

const CartPage = () => {
    const { cart, getCartTotal, clearCart } = useApp();

    if (cart.length === 0) {
        return (
            <div className="cart-page">
                <h1>Корзина</h1>
                <div className="empty-cart">
                    <p>Ваша корзина пуста</p>
                    <Link to="/" className="continue-shopping">
                        Продолжить покупки
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <h1>Корзина</h1>
            <div className="cart-items">
                {cart.map(item => (
                    <CartItem key={item.id} item={item} />
                ))}
            </div>
            <div className="cart-summary">
                <div className="total">
                    <h3>Итого: {getCartTotal().toLocaleString()} ₽</h3>
                </div>
                <div className="cart-actions">
                    <button onClick={clearCart} className="clear-cart-btn">
                        Очистить корзину
                    </button>
                    <button className="checkout-btn">
                        Оформить заказ
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CartPage;