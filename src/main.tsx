import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {Theme} from '@astryxdesign/core/theme';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@fontsource/limelight/latin-400.css';
import '@fontsource/league-gothic/latin-400.css';
import '@fontsource/yesteryear/latin-400.css';
import '@fontsource-variable/libre-franklin/wght.css';
import './site.css';
import {oldHollywood} from './theme';
import App from './App';

createRoot(document.getElementById('root')!).render(<StrictMode><Theme theme={oldHollywood} mode="dark"><App /></Theme></StrictMode>);
