import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './ContextForApp';
import Navigation from './Navigation';
import HomePage from './HomePage';
import CartPage from './CartPage';
import LoginPage from './Login';
import About from './About';
import Product from './Product';
import { useTheme } from './useTheme';

function ThemeWrapper() {
    useTheme();
    return (
        <div className="app">
            <Navigation />
            <main className="main-content">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/product/:id" element={<Product />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/cart" element={<CartPage />} />
                </Routes>
            </main>
        </div>
    );
}

function App() {
    return (
        <AppProvider>
            <Router>
                <ThemeWrapper />
            </Router>
        </AppProvider>
    );
}

export default App;