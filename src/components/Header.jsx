import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  const headerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '20px',
    backgroundColor: '#007bff',
    padding: '15px',
    borderRadius: '8px',
  };

  const btnStyle = {
    color: 'white',
    textDecoration: 'none',
    fontSize: '18px',
    fontWeight: 'bold',
    backgroundColor: '#0056b3',
    padding: '10px 15px',
    borderRadius: '8px',
  };

  return (
    <div style={headerStyle}>
      <Link to="/electronics" style={btnStyle}>Electronics</Link>
      <Link to="/kids" style={btnStyle}>Kids</Link>
      <Link to="/fasion" style={btnStyle}>Fasion</Link>
    </div>
  );
};

export default Header;
