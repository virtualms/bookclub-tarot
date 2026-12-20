import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/card.css';
import './styles/dialog.css';
import { mountBookclubTarotApp } from './ui/app-controller';

const root = document.getElementById('app');

if (root) {
  mountBookclubTarotApp({ root });
}
