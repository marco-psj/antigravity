import React from 'react';
import Typography from '../components/Typography/Typography';
import SpecCard from '../components/SpecCard/SpecCard';
import TypographySpec from '../components/TypographySpec/TypographySpec';
import ColorPalette from '../components/ColorPalette/ColorPalette';
import Button from '../components/Button/Button';
import Input from '../components/Input/Input';
import Select from '../components/Select/Select';
import Textarea from '../components/Textarea/Textarea';
import Badge from '../components/Badge/Badge';
import Image from '../components/Image/Image';
import Card from '../components/Card/Card';
import '../styles/main.scss';

function DesignSystemDemo() {
    return (
        <div className="demo-container" style={{ paddingBottom: '4rem' }}>
            <header style={{ marginBottom: '4rem', textAlign: 'center' }}>
                <div style={{
                    display: 'inline-block',
                    backgroundColor: 'var(--color-primary-100)',
                    color: 'var(--color-primary-700)',
                    padding: '0.5rem 1rem',
                    borderRadius: '999px',
                    fontWeight: 600,
                    fontSize: '14px',
                    marginBottom: '1rem'
                }}>
                    Design System v1.1
                </div>
                <Typography variant="hero">Typography & Style System</Typography>
                <Typography variant="body" style={{ marginTop: '1rem', maxWidth: '600px', marginInline: 'auto', color: 'var(--color-text-secondary)' }}>
                    A comprehensive guide to the typography, color palette, spacing, and effects used in this project.
                    Now includes advanced form elements, badges, and responsive images.
                </Typography>
            </header>

            {/* Typography Section */}
            <SpecCard title="Typography" description="Font family, weights, sizes, and line-heights.">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                    <TypographySpec variant="hero" name="Title Hero" weight="700 (Bold)" size="64px (4rem)" lineHeight="1.2" />
                    <TypographySpec variant="title" name="Title Page" weight="600 (Semibold)" size="48px (3rem)" lineHeight="1.2" />
                    <TypographySpec variant="subtitle" name="Subtitle" weight="500 (Medium)" size="32px (2rem)" lineHeight="1.2" />
                    <TypographySpec variant="heading" name="Heading" weight="600 (Semibold)" size="24px (1.5rem)" lineHeight="1.5" />
                    <TypographySpec variant="subheading" name="Subheading" weight="500 (Medium)" size="20px (1.25rem)" lineHeight="1.5" />
                    <TypographySpec variant="body" name="Body Base" weight="400 (Regular)" size="16px (1rem)" lineHeight="1.5" />
                    <TypographySpec variant="body-strong" name="Body Strong" weight="600 (Semibold)" size="16px (1rem)" lineHeight="1.5" />
                    <TypographySpec variant="small" name="Body Small" weight="400 (Regular)" size="14px (0.875rem)" lineHeight="1.5" />
                    <TypographySpec variant="code" name="Monospace Code" weight="400 (Regular)" size="14px" lineHeight="1.5" />
                </div>
            </SpecCard>

            <div style={{ height: '4rem' }} />

            {/* Colors Section */}
            <SpecCard title="Color Palette" description="Brand colors, neutrals, and semantic status colors.">
                <div style={{ display: 'grid', gap: '3rem' }}>
                    <div>
                        <Typography variant="subheading" style={{ marginBottom: '1.5rem' }}>Neutral / Grayscale</Typography>
                        <ColorPalette colors={[
                            { name: 'Neutral 100', value: 'var(--color-neutral-100)', hex: '#FFFFFF' },
                            { name: 'Neutral 200', value: 'var(--color-neutral-200)', hex: '#F9FAFB' },
                            { name: 'Neutral 300', value: 'var(--color-neutral-300)', hex: '#E5E7EB' },
                            { name: 'Neutral 400', value: 'var(--color-neutral-400)', hex: '#D1D5DB' },
                            { name: 'Neutral 500', value: 'var(--color-neutral-500)', hex: '#9CA3AF' },
                            { name: 'Neutral 600', value: 'var(--color-neutral-600)', hex: '#6B7280' },
                            { name: 'Neutral 700', value: 'var(--color-neutral-700)', hex: '#4B5563' },
                            { name: 'Neutral 800', value: 'var(--color-neutral-800)', hex: '#374151' },
                            { name: 'Neutral 900', value: 'var(--color-neutral-900)', hex: '#1F2937' },
                            { name: 'Neutral 1000', value: 'var(--color-neutral-1000)', hex: '#111827' },
                        ]} />
                    </div>
                    <div>
                        <Typography variant="subheading" style={{ marginBottom: '1.5rem' }}>Primary (Brand)</Typography>
                        <ColorPalette colors={[
                            { name: 'Primary 100', value: 'var(--color-primary-100)', hex: '#DBEAFE' },
                            { name: 'Primary 200', value: 'var(--color-primary-200)', hex: '#BFDBFE' },
                            { name: 'Primary 300', value: 'var(--color-primary-300)', hex: '#93C5FD' },
                            { name: 'Primary 400', value: 'var(--color-primary-400)', hex: '#60A5FA' },
                            { name: 'Primary 500', value: 'var(--color-primary-500)', hex: '#3B82F6' },
                            { name: 'Primary 600', value: 'var(--color-primary-600)', hex: '#2563EB' },
                            { name: 'Primary 700', value: 'var(--color-primary-700)', hex: '#1D4ED8' },
                            { name: 'Primary 800', value: 'var(--color-primary-800)', hex: '#1E40AF' },
                            { name: 'Primary 900', value: 'var(--color-primary-900)', hex: '#1E3A8A' },
                        ]} />
                    </div>
                    <div>
                        <Typography variant="subheading" style={{ marginBottom: '1.5rem' }}>Semantic (Status)</Typography>
                        <ColorPalette colors={[
                            { name: 'Success 500', value: 'var(--color-success-500)', hex: '#22C55E' },
                            { name: 'Warning 500', value: 'var(--color-warning-500)', hex: '#EAB308' },
                            { name: 'Danger 500', value: 'var(--color-danger-500)', hex: '#EF4444' },
                        ]} />
                    </div>
                </div>
            </SpecCard>

            <div style={{ height: '4rem' }} />

            {/* Spacing & Effects Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>

                <SpecCard title="Spacing Scale" description="4px base unit system.">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {[
                            { name: 'Space 100', val: '4px', var: 'var(--space-100)' },
                            { name: 'Space 200', val: '8px', var: 'var(--space-200)' },
                            { name: 'Space 400', val: '16px', var: 'var(--space-400)' },
                            { name: 'Space 600', val: '24px', var: 'var(--space-600)' },
                            { name: 'Space 800', val: '32px', var: 'var(--space-800)' },
                            { name: 'Space 1200', val: '48px', var: 'var(--space-1200)' },
                        ].map(s => (
                            <div key={s.name} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ width: '80px', fontSize: '12px', color: 'var(--color-text-secondary)' }}>{s.name}</div>
                                <div style={{ height: '24px', width: s.var, backgroundColor: 'var(--color-primary-300)', borderRadius: '4px' }}></div>
                                <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', fontFamily: 'monospace' }}>{s.val}</div>
                            </div>
                        ))}
                    </div>
                </SpecCard>

                <SpecCard title="Effects (Shadows)" description="Elevation and depth.">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <div style={{ padding: '1.5rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: 'var(--shadow-200)' }}>
                            <Typography variant="small-strong">Shadow 200 (Low)</Typography>
                        </div>
                        <div style={{ padding: '1.5rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: 'var(--shadow-400)' }}>
                            <Typography variant="small-strong">Shadow 400 (Medium)</Typography>
                        </div>
                        <div style={{ padding: '1.5rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: 'var(--shadow-600)' }}>
                            <Typography variant="small-strong">Shadow 600 (High)</Typography>
                        </div>
                    </div>
                </SpecCard>
            </div>

            <div style={{ height: '4rem' }} />

            {/* Forms & Components Section */}
            <SpecCard title="Components & Forms" description="Interactive elements and form inputs.">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>

                    {/* Buttons */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <Typography variant="subheading" style={{ marginBottom: '1rem' }}>Buttons</Typography>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <Typography variant="small-strong">Variants</Typography>
                            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                <Button>Primary</Button>
                                <Button variant="secondary">Secondary</Button>
                                <Button variant="ghost">Ghost</Button>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <Typography variant="small-strong">Sizes</Typography>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                                <Button size="small">Small</Button>
                                <Button size="medium">Medium</Button>
                                <Button size="large">Large</Button>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <Typography variant="small-strong">States</Typography>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <Button disabled>Disabled</Button>
                                <Button variant="secondary" disabled>Disabled</Button>
                            </div>
                        </div>
                    </div>

                    {/* Inputs */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <Typography variant="subheading" style={{ marginBottom: '1rem' }}>Inputs</Typography>

                        <Input label="Default Input" placeholder="Type something..." />

                        <Input
                            label="Error State"
                            placeholder="Invalid value"
                            error
                            defaultValue="Wrong input"
                            helperText="This field has an error."
                        />

                        <Input
                            label="Disabled"
                            placeholder="Read only"
                            disabled
                            defaultValue="Disabled content"
                        />

                        <div className="checkbox-wrapper">
                            <input type="checkbox" id="check1" style={{ display: 'none' }} />
                            <label htmlFor="check1" className="checkbox-visual">
                                <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M1 5L4.5 8.5L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </label>
                            <label htmlFor="check1" style={{ fontSize: '14px' }}>Checkbox Option</label>
                        </div>
                    </div>
                </div>
            </SpecCard>

            <div style={{ height: '4rem' }} />

            {/* Advanced Forms (Shipping & Menu) */}
            <SpecCard title="Advanced Forms & Menus" description="Complex form layouts and filter components.">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem' }}>

                    {/* Shipping Form */}
                    <div>
                        <Typography variant="subheading" style={{ marginBottom: '1.5rem' }}>Shipping Information</Typography>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <Input label="Full Name" placeholder="Value" />

                            <Select label="Location" defaultValue="0">
                                <option value="0">Select Country</option>
                                <option value="1">United States</option>
                                <option value="2">South Korea</option>
                                <option value="3">Canada</option>
                            </Select>

                            <Textarea label="Delivery Note" placeholder="Value" />

                            <div className="checkbox-wrapper" style={{ marginTop: '0.5rem' }}>
                                <input type="checkbox" id="terms" style={{ display: 'none' }} defaultChecked />
                                <label htmlFor="terms" className="checkbox-visual">
                                    <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M1 5L4.5 8.5L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </label>
                                <div style={{ display: 'flex', flexDirection: 'column' }}>
                                    <label htmlFor="terms" style={{ fontSize: '14px', fontWeight: 500 }}>I accept the terms</label>
                                    <a href="#" style={{ fontSize: '12px', color: 'var(--color-text-tertiary)', textDecoration: 'underline' }}>Read our T&Cs</a>
                                </div>
                            </div>

                            <Button fullWidth style={{ marginTop: '1rem' }}>Save shipping information</Button>
                        </div>
                    </div>

                    {/* Menu Filters */}
                    <div>
                        <Typography variant="subheading" style={{ marginBottom: '1.5rem' }}>Menu & Filters</Typography>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                            {/* Badges / Tags */}
                            <div>
                                <Typography variant="small-strong" style={{ display: 'block', marginBottom: '0.8rem' }}>Active Filters (Badges)</Typography>
                                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                    <Badge variant="neutral" onDismiss={() => { }}>Spring</Badge>
                                    <Badge variant="neutral" onDismiss={() => { }}>Smart</Badge>
                                    <Badge variant="neutral" onDismiss={() => { }}>Modern</Badge>
                                    <Badge variant="primary">New Arrival</Badge>
                                </div>
                            </div>

                            {/* Range Slider */}
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <Typography variant="small-strong">Price Range</Typography>
                                    <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>$0 - $100</span>
                                </div>
                                <input type="range" className="range-slider" />
                            </div>

                            {/* Checkbox List */}
                            <div>
                                <Typography variant="small-strong" style={{ display: 'block', marginBottom: '0.8rem' }}>Categories</Typography>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    {['Electronics', 'Clothing', 'Home & Garden', 'Sports'].map((item, i) => (
                                        <div key={i} className="checkbox-wrapper">
                                            <input type="checkbox" id={`cat-${i}`} style={{ display: 'none' }} />
                                            <label htmlFor={`cat-${i}`} className="checkbox-visual">
                                                <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M1 5L4.5 8.5L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </label>
                                            <label htmlFor={`cat-${i}`} style={{ fontSize: '14px' }}>{item}</label>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </SpecCard>

            <div style={{ height: '4rem' }} />

            {/* Cards Layout Example */}
            <section>
                <Typography variant="heading" style={{ marginBottom: '1.5rem' }}>Layout Example (Cards)</Typography>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                    <Card padding="1.5rem">
                        <div style={{ height: '140px', backgroundColor: 'var(--color-primary-100)', borderRadius: '8px', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span style={{ fontSize: '3rem' }}>🎨</span>
                        </div>
                        <Typography variant="subheading" style={{ marginBottom: '0.5rem' }}>Card Title</Typography>
                        <Typography variant="body" style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
                            A simple card component to display content with consistent padding and shadow.
                        </Typography>
                        <Button size="small" fullWidth>Action</Button>
                    </Card>

                    <Card padding="1.5rem">
                        <div style={{ height: '140px', backgroundColor: 'var(--color-success-100)', borderRadius: '8px', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span style={{ fontSize: '3rem' }}>🚀</span>
                        </div>
                        <Typography variant="subheading" style={{ marginBottom: '0.5rem' }}>Another Card</Typography>
                        <Typography variant="body" style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
                            Cards adapt to the grid layout automatically. Perfect for dashboards or galleries.
                        </Typography>
                        <Button variant="secondary" size="small" fullWidth>Learn More</Button>
                    </Card>

                    <Card padding="1.5rem">
                        <div style={{ height: '140px', backgroundColor: 'var(--color-warning-100)', borderRadius: '8px', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span style={{ fontSize: '3rem' }}>💡</span>
                        </div>
                        <Typography variant="subheading" style={{ marginBottom: '0.5rem' }}>Feature Highlight</Typography>
                        <Typography variant="body" style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
                            Use semantic colors to highlight different types of content within the card structure.
                        </Typography>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <Button size="small" style={{ flex: 1 }}>Yes</Button>
                            <Button variant="ghost" size="small" style={{ flex: 1 }}>No</Button>
                        </div>
                    </Card>
                </div>
            </section>

            <div style={{ height: '4rem' }} />

            {/* Image Ratios */}
            <SpecCard title="Image Aspects & Scaling" description="Responsive image containers with enforced aspect ratios.">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem', alignItems: 'end' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <Image src="https://images.unsplash.com/photo-1544979590-37e9b47cd705?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" ratio="1:1" />
                        <Typography variant="code" style={{ textAlign: 'center' }}>1:1</Typography>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <Image src="https://images.unsplash.com/photo-1544979590-37e9b47cd705?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" ratio="16:9" />
                        <Typography variant="code" style={{ textAlign: 'center' }}>16:9</Typography>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <Image src="https://images.unsplash.com/photo-1544979590-37e9b47cd705?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" ratio="4:3" />
                        <Typography variant="code" style={{ textAlign: 'center' }}>4:3</Typography>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <Image src="https://images.unsplash.com/photo-1544979590-37e9b47cd705?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" ratio="1:1" fit="fill" />
                        <Typography variant="code" style={{ textAlign: 'center' }}>Fill</Typography>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <Image src="https://images.unsplash.com/photo-1544979590-37e9b47cd705?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" ratio="original" />
                        <Typography variant="code" style={{ textAlign: 'center' }}>Natural</Typography>
                    </div>
                </div>
                <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: 'var(--color-warning-100)', borderRadius: '8px', border: '1px solid var(--color-warning-500)', color: 'var(--color-warning-700)' }}>
                    <Typography variant="body-small">
                        <strong>💡 Note:</strong> Images are not created as components in Figma but exist as components in code.
                        Aspect ratios fix the image sizes regardless of its natural dimensions, covering the object and positioned in the centre.
                    </Typography>
                </div>
            </SpecCard>

        </div>
    );
}

export default DesignSystemDemo;
