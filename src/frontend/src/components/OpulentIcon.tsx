interface OpulentIconProps {
  src: string;
  alt: string;
  size?: number;
  className?: string;
}

export function OpulentIcon({ src, alt, size = 24, className = '' }: OpulentIconProps) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      className={`opulent-icon ${className}`}
      style={{ width: size, height: size }}
      role="presentation"
    />
  );
}
