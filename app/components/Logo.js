import React from 'react';

export default function Logo({ width = 250 }) {
  return (
    <img 
      src="/logo.png" 
      alt="Materiales y Aceros Franc Logo" 
      style={{ width: width, maxWidth: '100%', height: '100%', objectFit: 'contain', borderRadius: '4px' }}
    />
  );
}
