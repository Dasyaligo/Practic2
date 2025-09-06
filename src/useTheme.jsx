import { useEffect } from 'react';
import { useApp } from './ContextForApp';

export const useTheme = () => {
    const { theme } = useApp();

    useEffect(() => {
        document.body.setAttribute('data-theme', theme);
    
        localStorage.setItem('theme', theme);
    }, [theme]);
};