import { motion } from 'framer-motion';

export default function GlowButton({ children, onClick, variant = 'primary', style = {}, disabled = false }) {
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 10,
    fontFamily: 'Inter, sans-serif',
    fontSize: '0.95rem',
    fontWeight: 700,
    padding: '14px 36px',
    borderRadius: 14,
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    transition: 'all 0.3s ease',
    ...style,
  };

  const variants = {
    primary: {
      background: 'linear-gradient(135deg, #00e676, #00c853)',
      color: '#06080d',
    },
    outline: {
      background: 'transparent',
      color: '#00e676',
      border: '1.5px solid #00e676',
    },
    danger: {
      background: 'linear-gradient(135deg, #ff5252, #d32f2f)',
      color: '#fff',
    },
    ghost: {
      background: 'rgba(255,255,255,0.05)',
      color: '#e6edf3',
      border: '1px solid rgba(255,255,255,0.1)',
    },
  };

  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.03, boxShadow: variant === 'primary'
        ? '0 8px 40px rgba(0,230,118,0.3)'
        : '0 4px 20px rgba(255,255,255,0.1)'
      } : {}}
      whileTap={!disabled ? { scale: 0.97 } : {}}
      onClick={disabled ? undefined : onClick}
      style={{ ...base, ...variants[variant] }}
    >
      {children}
    </motion.button>
  );
}
