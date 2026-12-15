import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/geist/200.css';
import '@fontsource/geist/400.css';
import '@fontsource/geist/500.css';
import '@fontsource/geist/600.css';
import '@fontsource/geist/700.css';
import '@fontsource/geist/800.css';
import '@fontsource/geist/900.css';
import '@fontsource/geist-mono/300.css';
import '@fontsource/geist-mono/400.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/chapters.css';
import './styles/mobile.css';
import './styles/sequence.css';
import './styles/app.css';
import './styles/lab.css';
import { App } from './app/App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
