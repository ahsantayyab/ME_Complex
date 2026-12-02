import React from 'react';
import { createRoot } from 'react-dom/client';
import Explore3D from './Explore3D.jsx';
import './explore.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Explore3D />
  </React.StrictMode>
);
