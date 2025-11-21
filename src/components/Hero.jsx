import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            minHeight: '80vh',
            alignItems: 'center',
            padding: '0 2rem',
            maxWidth: '1400px',
            margin: '0 auto',
            gap: '4rem'
        }}>
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
            >
                <span style={{
                    color: 'var(--color-accent)',
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    fontWeight: 600,
                    fontSize: '0.9rem'
                }}>
                    Premium Roasts
                </span>
                <h1 style={{
                    fontSize: '4rem',
                    lineHeight: 1.1,
                    margin: '1rem 0 2rem',
                    color: 'var(--color-primary)'
                }}>
                    Experience the <br /> Perfect Brew
                </h1>
                <p style={{
                    fontSize: '1.1rem',
                    color: '#666',
                    marginBottom: '2.5rem',
                    maxWidth: '400px'
                }}>
                    Artisan roasted beans sourced from the world's finest growers.
                    Roasted daily in small batches for peak flavor.
                </p>
                <button className="btn btn-primary">
                    Shop Now
                </button>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                style={{ position: 'relative' }}
            >
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '90%',
                    height: '90%',
                    backgroundColor: '#f0ebe0',
                    borderRadius: '50%',
                    zIndex: -1
                }}></div>
                <img
                    src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                    alt="Latte Art"
                    style={{
                        width: '100%',
                        height: 'auto',
                        borderRadius: '20px',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                    }}
                />
            </motion.div>
        </section>
    );
};

export default Hero;
