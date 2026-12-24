import { Link, Outlet } from 'react-router-dom';
const linkStyle = { color: '#fff', marginRight: '1rem' };
const PublicLayout = () => (
  <>
    <nav style={{ background: '#333', padding: '1rem' }}>
      <span style={{ color: '#fff', fontWeight: 'bold', marginRight: '2rem' }}>MERN Skeleton</span>
      <Link to="/" style={linkStyle}>Home</Link>
      <Link to="/portfolio" style={linkStyle}>My Portfolio</Link>
      <Link to="/about" style={linkStyle}>About</Link>
      <Link to="/projects" style={linkStyle}>Projects</Link>
      <Link to="/services" style={linkStyle}>Services</Link>
      <Link to="/contact" style={{ color: '#fff' }}>Contact</Link>
    </nav>
    <Outlet />
  </>
);
export default PublicLayout;
