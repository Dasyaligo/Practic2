import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "./ContextForApp";

export default function Login() {
    const navigate = useNavigate();
    const { setUser } = useApp();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    function handleLogin(e) {
        e.preventDefault();
        
      
        const isAuth = username.trim() !== "";
    
        if (isAuth) {
            setUser({ username: username.trim() });
            navigate("/"); 
        } else {
            alert("Пожалуйста, введите имя пользователя");
        }
    }

    return (
        <div className="login-page">
            <h2>Страница входа</h2>
            <form onSubmit={handleLogin} className="login-form">
                <div className="form-group">
                    <label htmlFor="username">Имя пользователя:</label>
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Введите ваш Use"
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Пароль:</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Введите пароль"
                    />
                </div>
                <button type="submit" className="login-btn">
                    Войти
                </button>
            </form>
        </div>
    );
}