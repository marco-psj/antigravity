import React from 'react';

const VARIANT_MAP = {
  hero: 'typo-hero',
  title: 'typo-title',
  subtitle: 'typo-subtitle',
  heading: 'typo-heading',
  subheading: 'typo-subheading',
  body: 'typo-body',
  'body-strong': 'typo-body-strong',
  'body-emphasis': 'typo-body-emphasis',
  link: 'typo-link',
  small: 'typo-small',
  'small-strong': 'typo-small-strong',
  code: 'typo-code',
};

const TAG_MAP = {
  hero: 'h1',
  title: 'h2',
  subtitle: 'p',
  heading: 'h3',
  subheading: 'h4',
  body: 'p',
  'body-strong': 'p',
  'body-emphasis': 'span',
  link: 'a',
  small: 'small',
  'small-strong': 'small',
  code: 'code',
};

const Typography = ({ variant = 'body', as, children, className = '', ...props }) => {
  const Component = as || TAG_MAP[variant] || 'p';
  const variantClass = VARIANT_MAP[variant] || 'typo-body';

  return (
    <Component className={`${variantClass} ${className}`} {...props}>
      {children}
    </Component>
  );
};

export default Typography;
