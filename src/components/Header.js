import React from 'react';
import { Button } from 'primereact/button';
import './Header.css';

const Header = ({ onLogin }) => {
  const handleLogin = () => {
    if (onLogin) {
      onLogin();
    }
  };

  return (
    <header className="header">
      <div className="header-left">Okta Login Portal</div>
      <div className="header-right">
        <Button label="Login" icon="pi pi-sign-in" onClick={handleLogin} className="p-button-text" />
      </div>
    </header>
  );
};

export default Header;
