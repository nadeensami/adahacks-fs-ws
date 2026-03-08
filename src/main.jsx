import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './App.jsx';
import './styles/main.css';
import { ProjectsContextProvider } from './context/projectContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProjectsContextProvider>
      <App />
    </ProjectsContextProvider>
  </StrictMode>,
);
