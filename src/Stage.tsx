import React from 'react';
export const Stage: React.FC<{ frame: number; zoom?: number; cx?: number; cy?: number; shake?: number; rot?: number; children: React.ReactNode }> = ({ frame, zoom = 1, cx = 540, cy = 1100, shake = 0, rot = 0, children }) => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, transform: `translate(${Math.sin(frame * 2.3) * shake}px, ${Math.cos(frame * 3.1) * shake}px) rotate(${rot}deg) scale(${zoom})`, transformOrigin: `${cx}px ${cy}px` }}>{children}</svg>
);
