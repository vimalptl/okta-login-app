import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PrimeReactProvider } from 'primereact/api';
import Header from './components/Header';
import Landing from './pages/Landing';
import Home from './pages/Home';

function App() {
  const handleLogin = () => {
    console.log('Login clicked - Okta implementation pending');
  };

  return (
    <PrimeReactProvider>
      <BrowserRouter>
        <Header onLogin={handleLogin} />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/home" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </PrimeReactProvider>
  );
}

export default App;
