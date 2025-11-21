import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';

const products = [
    {
        id: 1,
        name: 'Ethiopian Yirgacheffe',
        price: '$24.00',
        image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        roast: 'Light Roast'
    },
    {
        id: 2,
        name: 'Colombian Supremo',
        price: '$22.00',
        image: 'https://images.unsplash.com/photo-1587049352851-8d4e89186eff?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        roast: 'Medium Roast'
    },
    {
        id: 3,
        name: 'Sumatra Mandheling',
        price: '$26.00',
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        roast: 'Dark Roast'
    }
];

const ProductGrid = () => {
    return (
        <section style={{ padding: '6rem 2rem', backgroundColor: '#fff' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <span style={{
                        color: 'var(--color-accent)',
                        textTransform: 'uppercase',
                        letterSpacing: '2px',
                        fontWeight: 600,
                        fontSize: '0.9rem'
                    }}>
                        Our Collection
                    </span>
                    <h2 style={{ fontSize: '2.5rem', marginTop: '1rem', color: 'var(--color-primary)' }}>
                        Featured Beans
                    </h2>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '3rem'
                }}>
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            style={{ cursor: 'pointer' }}
                        >
                            <div style={{
                                backgroundColor: '#f9f9f9',
                                borderRadius: '12px',
                                overflow: 'hidden',
                                marginBottom: '1.5rem',
                                position: 'relative'
                            }}>
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    style={{
                                        width: '100%',
                                        height: '300px',
                                        objectFit: 'cover',
                                        transition: 'transform 0.5s ease'
                                    }}
                                    onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                                />
                                <button style={{
                                    position: 'absolute',
                                    bottom: '1rem',
                                    right: '1rem',
                                    backgroundColor: 'white',
                                    padding: '0.8rem',
                                    borderRadius: '50%',
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'var(--color-primary)'
                                }}>
                                    <ShoppingCart size={20} />
                                </button>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div>
                                    <p style={{ fontSize: '0.9rem', color: '#888', marginBottom: '0.5rem' }}>{product.roast}</p>
                                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{product.name}</h3>
                                </div>
                                <span style={{ fontWeight: 600, fontSize: '1.1rem' }}>{product.price}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductGrid;
