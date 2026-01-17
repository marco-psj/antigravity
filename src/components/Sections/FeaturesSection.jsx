import React from 'react';
import Typography from '../../components/Typography/Typography';
import Card from '../../components/Card/Card';
import Button from '../../components/Button/Button';

const FeaturesSection = () => {
    const features = Array(6).fill({
        title: 'Quote',
        user: 'Title',
        desc: 'Description'
    });

    return (
        <section className="container features-section">
            <div className="features-section__header">
                <Typography variant="heading">Heading</Typography>
                <Typography variant="body" style={{ color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
                    Subheading
                </Typography>
            </div>

            <div className="features-section__grid">
                {features.map((item, index) => (
                    <Card key={index} padding="1.5rem">
                        <Typography variant="heading" style={{ marginBottom: '1rem' }}>"{item.title}"</Typography>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '1rem' }}>
                            <div style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                backgroundColor: 'var(--color-neutral-300)',
                                overflow: 'hidden'
                            }}>
                                <img src={`https://i.pravatar.cc/150?img=${index + 10}`} alt="User" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div>
                                <Typography variant="body-strong" style={{ display: 'block', lineHeight: '1.2' }}>{item.user}</Typography>
                                <Typography variant="small" style={{ color: 'var(--color-text-secondary)', lineHeight: '1.2' }}>{item.desc}</Typography>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </section>
    );
};

export default FeaturesSection;
