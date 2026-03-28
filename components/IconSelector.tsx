
import React from 'react';
import { ICON_MAP } from '../types';
import * as LucideIcons from 'lucide-react';
import '../styles/app.css';

interface IconSelectorProps {
  currentIcon: string;
  onSelect: (icon: string) => void;
}

const IconSelector: React.FC<IconSelectorProps> = ({ currentIcon, onSelect }) => {
  const renderIcon = (iconName: string) => {
    const IconComponent = (LucideIcons as any)[iconName];
    if (IconComponent) return <IconComponent size={18} />;
    return null;
  };

  return (
    <div className="icon-selector">
      {Object.entries(ICON_MAP).map(([key, iconName]) => (
        <button
          key={key}
          onClick={() => onSelect(key)}
          className={`icon-button ${currentIcon === key ? 'selected' : ''}`}
          title={key}
        >
          {renderIcon(iconName)}
        </button>
      ))}
    </div>
  );
};

export default IconSelector;
