import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from "./Card";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <Card />
    </div>
  );
}

export default App;