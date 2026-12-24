import React from 'react';
import { Link, useLocation } from 'react-router-dom';
const Navbar = () => {
  const location = useLocation();
  return (
    <nav style={{ padding: '1rem', background: '#333', color: '#fff', display: 'flex', alignItems: 'center' }}>
      <span style={{ fontWeight: 'bold', marginRight: '2rem' }}>MERN Skeleton</span>
      <Link to="/" style={navStyle(location.pathname === '/')}>Home</Link>
      <Link to="/portfolio" style={navStyle(location.pathname === '/portfolio')}>My Portfolio</Link>
      <Link to="/about" style={navStyle(location.pathname === '/about')}>About</Link>
      <Link to="/projects" style={navStyle(location.pathname === '/projects')}>Projects</Link>
      <Link to="/services" style={navStyle(location.pathname === '/services')}>Services</Link>
      <Link to="/contact" style={navStyle(location.pathname === '/contact')}>Contact</Link>
    </nav>
  );
};
const navStyle = (active) => ({ color: '#fff', marginRight: '1rem', textDecoration: active ? 'underline' : 'none' });
export default Navbar;
