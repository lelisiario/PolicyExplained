import { Link } from 'react-router-dom';

// Add more links here as you need them, for example
// { label: 'Instagram', href: 'https://www.instagram.com/yourhandle' },
const socialLinks = [
  { label: 'Support me on Patreon', href: 'https://www.patreon.com/cw/LearnwithLaur' },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        marginTop: '48px',
        padding: '24px 20px',
        backgroundColor: '#003049',
        color: '#FFFFFF',
        textAlign: 'center',
        fontSize: '14px',
      }}
    >
      <nav aria-label="Footer" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '16px', marginBottom: '12px' }}>
        <Link to="/" style={{ color: '#FDD686' }}>Home</Link>
        <Link to="/legislation" style={{ color: '#FDD686' }}>Legislation</Link>
        <Link to="/elected-officials" style={{ color: '#FDD686' }}>Elected Officials</Link>
        <Link to="/educational-resources" style={{ color: '#FDD686' }}>Educational Resources</Link>
        {socialLinks.map((link) => (
          <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" style={{ color: '#FDD686' }}>
            {link.label}
          </a>
        ))}
      </nav>
      <p style={{ margin: '0 0 6px' }}>
        Bill information comes from the official Congress.gov API.
      </p>
      <p style={{ margin: 0 }}>&copy; {year} Policy Explained</p>
    </footer>
  );
};

export default Footer;
