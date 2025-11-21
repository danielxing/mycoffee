import React from 'react';
import { ShoppingBag, Search, Menu } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
                padding: '1.5rem 2rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                backgroundColor: 'var(--color-background)',
                position: 'sticky',
                top: 0,
                zIndex: 100,
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                <Menu className="mobile-menu" style={{ display: 'none' }} />
                <a href="/" style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    letterSpacing: '-0.5px'
                }}>
                    Daniel's Coffee
                </a>
            </div>

            <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-nav">
                <a href="#" style={{ fontWeight: 500 }}>Shop</a>
                <a href="#" style={{ fontWeight: 500 }}>Our Story</a>
                <a href="#" style={{ fontWeight: 500 }}>Wholesale</a>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <Search size={20} style={{ cursor: 'pointer' }} />
                <div style={{ position: 'relative', cursor: 'pointer' }}>
                    <ShoppingBag size={20} />
                    <span style={{
                        position: 'absolute',
                        top: '-8px',
                        right: '-8px',
                        backgroundColor: 'var(--color-primary)',
                        color: 'white',
                        fontSize: '0.7rem',
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>0</span>
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
