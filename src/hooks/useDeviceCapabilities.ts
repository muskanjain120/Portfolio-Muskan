import { useEffect, useState } from 'react';

export interface DeviceCapabilities {
  reducedMotion: boolean;
  isTouchDevice: boolean;
  isLowPower: boolean;
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [caps, setCaps] = useState<DeviceCapabilities>({
    reducedMotion: false,
    isTouchDevice: false,
    isLowPower: false,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(pointer: coarse)');

    const evaluate = () => {
      const reducedMotion = motionQuery.matches;
      const isTouchDevice = pointerQuery.matches || window.innerWidth < 768;
      const cores = navigator.hardwareConcurrency ?? 8;
      const isLowPower = reducedMotion || cores <= 4 || window.innerWidth < 768;
      setCaps({ reducedMotion, isTouchDevice, isLowPower });
    };

    evaluate();
    motionQuery.addEventListener('change', evaluate);
    pointerQuery.addEventListener('change', evaluate);
    window.addEventListener('resize', evaluate);

    return () => {
      motionQuery.removeEventListener('change', evaluate);
      pointerQuery.removeEventListener('change', evaluate);
      window.removeEventListener('resize', evaluate);
    };
  }, []);

  return caps;
}
