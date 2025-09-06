import { NavLink } from 'react-router-dom';
import { useApp } from './ContextForApp';

function Navigation() {
    const { theme, toggleTheme, getCartItemsCount, user } = useApp();

    return (
        <nav className={`navigation ${theme}`}>
            <div className="nav-brand">
                <NavLink to="/">Onlyphones</NavLink>
            </div>
            <div className="nav-links">
                <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
                    Главная
                </NavLink>
                <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>
                    О нас
                </NavLink>
                <NavLink to="/cart" className={({ isActive }) => isActive ? 'active' : ''}>
                    Корзина 
                    {getCartItemsCount() > 0 && (
                        <span className="cart-badge">{getCartItemsCount()}</span>
                    )}
                </NavLink>
                {user ? (
                    <span className="user-info">Привет, {user.username}!</span>
                ) : (
                    <NavLink to="/login" className={({ isActive }) => isActive ? 'active' : ''}>
                        Войти
                    </NavLink>
                )}
            </div>
            <button onClick={toggleTheme} className="theme-toggle">
                {theme === 'light' ? 'Светлая' : 'Тёмная'}
            </button>
        </nav>
    );
}

export default Navigation;