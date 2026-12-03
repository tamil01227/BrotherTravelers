import React from 'react';

interface BrandLogoProps {
  variant?: 'header' | 'drawer' | 'footer';
}

const variantStyles = {
  header: {
    image: 'h-[72px] w-[100px]',
  },
  drawer: {
    image: 'h-[68px] w-[94px]',
  },
  footer: {
    image: 'h-[68px] w-[94px]',
  },
};

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'header' }) => {
  const styles = variantStyles[variant];

  return (
    <span className="inline-flex items-center">
      <img
        src="/brand-logo.jpeg"
        alt="BROTHER'S TRAVELS"
        className={`${styles.image} shrink-0 rounded-md object-contain`}
        width="100"
        height="72"
      />
    </span>
  );
};
