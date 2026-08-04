import React, { useState } from 'react';

const PRESET_ACCENTS = [
  { name: 'Purple', value: '#6C63FF' },
  { name: 'Emerald', value: '#10B981' },
  { name: 'Cyan', value: '#06B6D4' },
  { name: 'Rose', value: '#F43F5E' },
  { name: 'Amber', value: '#F59E0B' },
];

const ThemeCustomizer = () => {
  const [activeColor, setActiveColor] = useState('#6C63FF');

  const handleColorChange = (color) => {
    setActiveColor(color);
    document.documentElement.style.setProperty('--first-color', color);
  };

  return (
    <div className="theme-customizer">
      <span className="customizer-label">Accent Color:</span>
      <div className="color-options">
        {PRESET_ACCENTS.map((accent) => (
          <button
            key={accent.name}
            className={`color-btn ${activeColor === accent.value ? 'active' : ''}`}
            style={{ backgroundColor: accent.value }}
            onClick={() => handleColorChange(accent.value)}
            title={accent.name}
          />
        ))}
      </div>
    </div>
  );
};

export default ThemeCustomizer;