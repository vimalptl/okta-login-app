import React from 'react';

const Home = () => {
  return (
    <div style={{ maxWidth: 480, margin: '4rem auto', background: '#fff', padding: '2rem', borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
      <h2>Welcome to the Home Page!</h2>
      <p>This is a protected page that will eventually require authentication.</p>
    </div>
  );
};

export default Home;
