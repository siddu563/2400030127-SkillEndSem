import React from 'react';
import { useLocation } from 'react-router-dom';

const Footer = () => {
  const location = useLocation();

  const containerStyle = {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '20px',
    padding: '20px',
    backgroundColor: '#f8f9fa',
    borderTop: '2px solid #ddd',
  };

  const cardStyle = {
    width: '200px',
    textAlign: 'center',
    backgroundColor: 'white',
    padding: '15px',
    borderRadius: '10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  };

  const imgStyle = {
    width: '100%',
    height: '150px',
    objectFit: 'cover',
    borderRadius: '10px',
  };

  const buttonStyle = {
    marginTop: '10px',
    padding: '8px 12px',
    border: 'none',
    borderRadius: '6px',
    backgroundColor: '#007bff',
    color: 'white',
    cursor: 'pointer',
  };

  // 🔄 Dynamic footer content
  const getFooterItems = () => {
    if (location.pathname === '/electronics') {
      return [
        { name: 'Laptop', img: 'laptop.jpg' },
        { name: 'Headphones', img: 'headphones.jpg' },
        { name: 'Smartphone', img: 'phone.jpg' },
      ];
    } else if (location.pathname === '/kids') {
      return [
        { name: 'Toy Car', img: 'toycar.jpg' },
        { name: 'Kids T-shirt', img: 'tshirt.jpg' },
        { name: 'School Bag', img: 'bag.jpg' },
      ];
    } else if (location.pathname === '/fasion') {
      return [
        { name: 'Jeans', img: 'jeans.jpg' },
        { name: 'Shoes', img: 'shoes.jpg' },
        { name: 'Watch', img: 'watch.jpg' },
      ];
    } else {
      return [];
    }
  };

  const footerItems = getFooterItems();

  return (
    <div style={containerStyle}>
      {footerItems.length === 0 ? (
        <h3>Select a category to view items.</h3>
      ) : (
        footerItems.map((item, index) => (
          <div key={index} style={cardStyle}>
            <img src={item.img} alt={item.name} style={imgStyle} />
            <h4>{item.name}</h4>
            <button style={buttonStyle}>Buy Now</button>
            <button style={{ ...buttonStyle, backgroundColor: '#28a745' }}>Add to Cart</button>
          </div>
        ))
      )}
    </div>
  );
};

export default Footer;
