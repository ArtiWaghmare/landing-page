import styles from './Button.module.css';

/**
 * The only button in the app. Renders an <a> when `href` is given, otherwise a
 * <button>, so navigation and actions stay semantically correct without a
 * second component.
 */
export default function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  ...rest
}) {
  const Tag = href ? 'a' : 'button';
  const classes = [
    styles.btn,
    styles[variant],
    styles[size],
    fullWidth ? styles.full : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag href={href} className={classes} {...rest}>
      {children}
    </Tag>
  );
}
