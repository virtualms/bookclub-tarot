import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BookclubTarotApp } from './App';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/card.css';
import './styles/dialog.css';
import './styles/lightbox.css';

const rootEl = document.getElementById('app');

if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <BookclubTarotApp />
    </StrictMode>,
  );
}
