import React from 'react';

interface ShinyTextProps {
  text: string;
  speedSeconds?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * React Bits–style ShinyText tuned strictly to our architectural slate & metallic
 * palette (Light: #315B78/#A9BFD0, Dark: #86A9C1/#F3F3EF).
 */
export const ShinyText: React.FC<ShinyTextProps> = ({
  text,
  speedSeconds = 5,
  className = '',
  style,
}) => {
  return (
    <span
      className={`rb-shiny-text ${className}`.trim()}
      style={{
        ['--shine-duration' as string]: `${speedSeconds}s`,
        ...style,
      }}
    >
      {text}
    </span>
  );
};
