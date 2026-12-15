import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

export const CustomCursor: React.FC = () => {
  const { reducedMotion, isTouchDevice } = useDeviceCapabilities();
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);

  const cursorX = useSpring(-100, { stiffness: 420, damping: 32, mass: 0.2 });
  const cursorY = useSpring(-100, { stiffness: 420, damping: 32, mass: 0.2 });

  useEffect(() => {
    if (reducedMotion || isTouchDevice) return;

    const handleMove = (e: MouseEvent) => {
      setVisible(true);
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = target.closest(
          'a, button, input, textarea, [role="button"], [data-cursor="interactive"]'
        );
        setIsInteractive(Boolean(interactive));
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [reducedMotion, isTouchDevice, cursorX, cursorY]);

  if (reducedMotion || isTouchDevice || !visible) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#00D9FF]/55 md:block"
        style={{
          x: cursorX,
          y: cursorY,
          width: isInteractive ? 42 : 26,
          height: isInteractive ? 42 : 26,
          backgroundColor: isInteractive
            ? 'rgba(91, 140, 255, 0.12)'
            : 'transparent',
          transition: 'width 0.2s ease, height 0.2s ease, background-color 0.2s ease',
        }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00D9FF] shadow-[0_0_10px_#00D9FF] md:block"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      />
    </>
  );
};
