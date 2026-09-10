import React from 'react';

interface AnimatedButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'white';
  href?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
}

export const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  children,
  variant = 'primary',
  href,
  icon,
  iconPosition = 'right',
  className = '',
  ...props
}) => {
  const baseStyle = "inline-flex items-center justify-center font-sans font-medium px-6 py-3.5 rounded-full text-base transition-all duration-300 transform ease-out hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 select-none active:translate-y-0 active:shadow-md cursor-pointer";
  
  const variants = {
    primary: "bg-primary text-bg-base hover:bg-primary-hover focus:ring-primary",
    secondary: "bg-secondary text-white hover:bg-secondary-hover focus:ring-secondary",
    outline: "border-2 border-primary text-primary hover:bg-primary hover:text-bg-base focus:ring-primary",
    white: "bg-white text-primary hover:bg-primary hover:text-white shadow-md focus:ring-white"
  };

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="mr-2 inline-flex items-center">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="ml-2 inline-flex items-center">{icon}</span>}
    </>
  );

  const buttonClass = `${baseStyle} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={buttonClass}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      className={buttonClass}
      {...props}
    >
      {content}
    </button>
  );
};

export default AnimatedButton;
