import React from 'react';
import { Button } from 'primereact/button';

const Landing = ({ onLogin }) => {
  const handleLogin = () => {
    if (onLogin) {
      onLogin();
    }
  };

  return (
    <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '70vh' }}>
      <section style={{ background: '#fff', padding: '2.5rem 2rem', borderRadius: 10, boxShadow: '0 2px 12px rgba(0,0,0,0.07)', minWidth: 320, maxWidth: 420 }}>
        <h1 style={{ fontWeight: 700, fontSize: '2rem', marginBottom: 16, color: '#3f51b5' }}>Welcome to the Portal</h1>
        <p style={{ fontSize: '1.1rem', marginBottom: 32, color: '#444' }}>
          Please login to access the secure portal.
        </p>
        <Button 
          label="Login" 
          icon="pi pi-sign-in" 
          onClick={handleLogin}
          style={{ width: '100%', fontSize: '1.1rem' }}
        />
      </section>
    </main>
  );
};

export default Landing;
