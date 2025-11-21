import React from 'react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '4rem 2rem' }}>
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '4rem',
                    marginBottom: '4rem'
                }}>
                    <div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontFamily: 'var(--font-serif)' }}>Daniel's Coffee</h3>
                        <p style={{ color: '#ccc', lineHeight: 1.8 }}>
                            Crafting the perfect cup, one bean at a time. Join us on our journey to coffee excellence.
                        </p>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Shop</h4>
                        <ul style={{ listStyle: 'none', color: '#ccc' }}>
                            <li style={{ marginBottom: '0.8rem' }}><a href="#">All Coffee</a></li>
                            <li style={{ marginBottom: '0.8rem' }}><a href="#">Equipment</a></li>
                            <li style={{ marginBottom: '0.8rem' }}><a href="#">Subscriptions</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Company</h4>
                        <ul style={{ listStyle: 'none', color: '#ccc' }}>
                            <li style={{ marginBottom: '0.8rem' }}><a href="#">Our Story</a></li>
                            <li style={{ marginBottom: '0.8rem' }}><a href="#">Wholesale</a></li>
                            <li style={{ marginBottom: '0.8rem' }}><a href="#">Contact</a></li>
                        </ul>
                    </div>
                </div>

                <div style={{
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                    paddingTop: '2rem',
                    textAlign: 'center',
                    color: '#888',
                    fontSize: '0.9rem'
                }}>
                    © 2025 Daniel's Coffee. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
