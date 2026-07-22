import React from 'react';
import { Image, Box, Layers } from 'lucide-react';

export default function WireframePlaceholder({ 
  label = "IMAGE PLACEHOLDER", 
  dimensions = "AUTO", 
  aspectRatio = "auto",
  height = "100%",
  className = "" 
}) {
  return (
    <div 
      className={`wireframe-box ${className}`}
      style={{ aspectRatio, height }}
      aria-label={`Wireframe placeholder for ${label}`}
    >
      <Image size={24} className="placeholder-icon" />
      <span className="placeholder-label">{label}</span>
      <span className="placeholder-dims">{dimensions}</span>
    </div>
  );
}
