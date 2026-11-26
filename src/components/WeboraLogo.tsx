import { motion } from 'motion/react';

interface WeboraLogoProps {
  size?: 'sm' | 'lg';
  animated?: boolean;
}

export default function WeboraLogo({ size = 'sm', animated = false }: WeboraLogoProps) {
  const iconDimensions = size === 'lg' ? 'h-12 w-12' : 'h-8 w-8';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <motion.svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={iconDimensions}
        aria-hidden="true"
        animate={
          animated
            ? {
                rotate: [0, 2, -2, 0],
              }
            : undefined
        }
        transition={
          animated
            ? {
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }
            : undefined
        }
      >
        <defs>
          <linearGradient id="webora-violet" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#c4b5fd" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#6d28d9" />
          </linearGradient>
        </defs>
        <rect
          x="3"
          y="3"
          width="42"
          height="42"
          rx="11"
          fill="#0c0816"
          stroke="url(#webora-violet)"
          strokeWidth="1.75"
        />
        <motion.path
          d="M12 16L17.5 32L24 19L30.5 32L36 16"
          stroke="#f8fafc"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={animated ? { pathLength: 0.2, opacity: 0.7 } : false}
          animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
          transition={animated ? { duration: 1.2, ease: 'easeOut' } : undefined}
        />
        <path
          d="M16 12.5H32"
          stroke="#a78bfa"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.7"
        />
      </motion.svg>
      <span
        className={`font-display font-bold tracking-tight text-white whitespace-nowrap shrink-0 ${
          size === 'lg' ? 'text-2xl' : 'text-lg'
        }`}
      >
        WEBORA
      </span>
    </span>
  );
}
