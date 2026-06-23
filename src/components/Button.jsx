import { Link } from 'react-router-dom';
import { ArrowRight } from './Icons.jsx';
import './Button.css';

/* variant: 'outline' | 'filled' | 'cream' | 'ghost'
   size: 'md' | 'sm' | 'lg' */
export function Button({
  to,
  href,
  variant = 'outline',
  size = 'md',
  arrow = false,
  children,
  onClick,
  type = 'button',
  className = '',
  ...rest
}) {
  const classes = `btn btn--${variant} btn--${size} ${className}`.trim();
  const content = (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight size={15} className="btn__arrow" />}
    </>
  );
  if (to) return <Link to={to} className={classes} {...rest}>{content}</Link>;
  if (href) return <a href={href} className={classes} {...rest}>{content}</a>;
  return <button type={type} onClick={onClick} className={classes} {...rest}>{content}</button>;
}
