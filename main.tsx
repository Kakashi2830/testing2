import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import { ThemeProvider } from 'next-themes';
import App from './App.tsx';
import './index.css';

const ThemeProviderAny = ThemeProvider as any;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProviderAny attribute="class" defaultTheme="dark">
      <App />
    </ThemeProviderAny>
  </StrictMode>,
);
