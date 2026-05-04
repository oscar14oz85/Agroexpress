import React from 'react';

interface TextWaveEffectProps {
  text: string;
  className?: string;
}

const TextWaveEffect: React.FC<TextWaveEffectProps> = ({ text, className = '' }) => {
  return (
    <span className={`inline-block overflow-wrap-break-word ${className}`}>
      {text.split('').map((char, index) => (
        <span
          key={index}
          className="wave-char"
          style={{
            animationDelay: `${index * 0.05}s`,
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
};

export default React.memo(TextWaveEffect);
