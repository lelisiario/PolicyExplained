import { Link } from 'react-router-dom';
import { colors } from '../theme';
import { useI18n } from '../i18n/I18nContext';

const linkStyle = { color: colors.goldLight, textDecoration: 'none', fontWeight: 600 };

// Add more links here as you need them, for example
// { label: 'Instagram', href: 'https://www.instagram.com/yourhandle' },
export const PATREON_URL = 'https://www.patreon.com/cw/LearnwithLaur';
const socialLinks = [
  { label: 'patreon' as const, href: PATREON_URL },
];

const Footer = () => {
  const year = new Date().getFullYear();
  const { m } = useI18n();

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
      <nav aria-label={m.footer.label} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px', marginBottom: '16px' }}>
        <Link to="/" style={linkStyle}>{m.nav.home}</Link>
        <Link to="/legislation" style={linkStyle}>{m.nav.legislation}</Link>
        <Link to="/elected-officials" style={linkStyle}>{m.nav.electedOfficials}</Link>
        <Link to="/educational-resources" style={linkStyle}>{m.nav.educationalResources}</Link>
        <Link to="/about" style={linkStyle}>{m.nav.about}</Link>
        <Link to="/report" style={linkStyle}>{m.report.footer}</Link>
        <Link to="/privacy" style={linkStyle}>{m.footer.privacy}</Link>
        {socialLinks.map((link) => (
          <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" style={linkStyle}>
            {m.footer[link.label]}
          </a>
        ))}
      </nav>
      <p style={{ margin: '0 0 6px' }}>
        {m.footer.dataSource}
      </p>
      <p style={{ margin: 0 }}>&copy; {year} Policy Explained</p>
    </footer>
  );
};

export default Footer;
