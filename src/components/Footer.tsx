import React from 'react';

interface FooterLink {
  label: string;
  href: string;
}

interface FooterProps {
  brand: string;
  links?: FooterLink[];
  socialLinks?: FooterLink[];
}

const Footer: React.FC<FooterProps> = ({
  brand,
  links = [],
  socialLinks = [],
}) => {
  return (
    <footer style={styles.footer}>
      <div style={styles.top}>
        <h3 style={styles.brand}>{brand}</h3>

        <div style={styles.columns}>
          <div>
            <h4 style={styles.title}>Links</h4>
            {links.map((link) => (
              <a key={link.label} href={link.href} style={styles.link}>
                {link.label}
              </a>
            ))}
          </div>

          <div>
            <h4 style={styles.title}>Follow Us</h4>
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} style={styles.link}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div style={styles.bottom}>
        © {new Date().getFullYear()} {brand}. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

const styles: { [key: string]: React.CSSProperties } = {
  footer: {
    padding: '32px',
    backgroundColor: '#111',
    color: '#fff',
    fontFamily: 'sans-serif',
  },
  top: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '24px',
  },
  brand: {
    margin: 0,
  },
  columns: {
    display: 'flex',
    gap: '40px',
  },
  title: {
    marginBottom: '8px',
    fontSize: '14px',
    color: '#ccc',
  },
  link: {
    display: 'block',
    color: '#fff',
    textDecoration: 'none',
    marginBottom: '6px',
    fontSize: '14px',
  },
  bottom: {
    marginTop: '24px',
    fontSize: '12px',
    color: '#aaa',
    borderTop: '1px solid #333',
    paddingTop: '12px',
  },
};
