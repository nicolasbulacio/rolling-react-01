import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import HolaMundo from './components/holaMundo';

function App() {
  return (
    <div style={{ textAlign: 'center', marginTop: '3rem' }}>
      <HolaMundo />
    </div>
  );
}

export default App;