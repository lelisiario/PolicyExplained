import { Link } from 'react-router-dom';
import { colors } from '../theme';

const linkStyle = { color: colors.goldLight, textDecoration: 'none', fontWeight: 600 };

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
        marginTop: '64px',
        padding: '32px 20px',
        backgroundColor: colors.navy,
        color: 'rgba(255, 255, 255, 0.85)',
        textAlign: 'center',
        fontSize: '14px',
      }}
    >
      <nav aria-label="Footer" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px', marginBottom: '16px' }}>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/legislation" style={linkStyle}>Legislation</Link>
        <Link to="/elected-officials" style={linkStyle}>Elected Officials</Link>
        <Link to="/educational-resources" style={linkStyle}>Educational Resources</Link>
        {socialLinks.map((link) => (
          <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" style={linkStyle}>
            {link.label}
          </a>
        ))}
      </nav>
      <p style={{ margin: '0 0 6px' }}>
        Bill information comes from the official Congress.gov API.
      </p>
      <p style={{ margin: 0 }}>&copy; {year} PolicyExplained</p>
    </footer>
  );
};

export default Footer;
