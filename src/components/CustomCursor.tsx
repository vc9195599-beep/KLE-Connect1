import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (target) {
        const isClickable = !!target.closest('a, button, input, select, textarea, [role="button"], .clickable, card, img');
        setIsHovered(isClickable);
      }
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  let cursorStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    pointerEvents: 'none',
    zIndex: 99999,
    transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
    transition: 'width 0.25s cubic-bezier(0.16, 1, 0.3, 1), height 0.25s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.25s cubic-bezier(0.16, 1, 0.3, 1), border 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
  };

  if (isPressed) {
    cursorStyle = {
      ...cursorStyle,
      width: '44px',
      height: '44px',
      backgroundColor: 'transparent',
      border: '5px solid rgba(20,16,18,0.9)',
    };
  } else if (isHovered) {
    cursorStyle = {
      ...cursorStyle,
      width: '38px',
      height: '38px',
      backgroundColor: 'rgba(72,62,68,0.35)',
      border: 'none',
    };
  } else {
    cursorStyle = {
      ...cursorStyle,
      width: '26px',
      height: '26px',
      backgroundColor: 'rgba(72,62,68,0.55)',
      border: 'none',
    };
  }

  return <div style={cursorStyle} className="custom-cursor rounded-full" />;
};
