import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 3D Truck Scene using the real truck image + CSS 3D transforms
 * Creates a floating, rotating 3D card effect with glowing eco particles
 */
export default function TruckScene3D({ height = 500 }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState([]);

  // Generate floating particles
  useEffect(() => {
    const pts = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      delay: Math.random() * 5,
      duration: Math.random() * 3 + 4,
    }));
    setParticles(pts);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        width: '100%',
        height,
        position: 'relative',
        perspective: '1200px',
        overflow: 'hidden',
        borderRadius: 24,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Background glow */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at 50% 60%, rgba(0,230,118,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Floating green particles */}
      {particles.map(p => (
        <motion.div
          key={p.id}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.7, 0.2],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: '#00e676',
            boxShadow: '0 0 8px rgba(0,230,118,0.6)',
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* Ground reflection ring */}
      <motion.div
        animate={{ scale: [1, 1.05, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          bottom: '8%',
          width: '80%',
          height: '30%',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(0,230,118,0.12) 0%, transparent 70%)',
          filter: 'blur(10px)',
          pointerEvents: 'none',
        }}
      />

      {/* 3D Truck Image */}
      <motion.div
        animate={{
          y: [0, -8, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          position: 'relative',
          transformStyle: 'preserve-3d',
          transform: `
            rotateY(${mousePos.x * 15}deg) 
            rotateX(${-mousePos.y * 10}deg)
          `,
          transition: 'transform 0.15s ease-out',
        }}
      >
        {/* Main truck image */}
        <motion.img
          src="/truck.png"
          alt="Green Logistics Truck"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          style={{
            width: 'clamp(320px, 40vw, 520px)',
            height: 'auto',
            borderRadius: 16,
            filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.5)) drop-shadow(0 0 30px rgba(0,230,118,0.2))',
            transform: 'translateZ(40px)',
          }}
        />

        {/* Green glow border underneath */}
        <div style={{
          position: 'absolute',
          inset: -3,
          borderRadius: 18,
          background: 'linear-gradient(135deg, rgba(0,230,118,0.3), rgba(0,191,165,0.1), rgba(0,176,255,0.2))',
          zIndex: -1,
          filter: 'blur(8px)',
          transform: 'translateZ(20px)',
        }} />

        {/* Floating eco badge */}
        <motion.div
          animate={{ y: [0, -6, 0], rotate: [0, 3, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          style={{
            position: 'absolute',
            top: -20,
            right: -15,
            background: 'linear-gradient(135deg, #00e676, #00c853)',
            color: '#06080d',
            fontWeight: 800,
            fontSize: '0.75rem',
            padding: '6px 14px',
            borderRadius: 20,
            boxShadow: '0 4px 20px rgba(0,230,118,0.4)',
            transform: 'translateZ(60px)',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          🌱 ECO
        </motion.div>

        {/* CO₂ reduction badge */}
        <motion.div
          animate={{ y: [0, -5, 0], rotate: [0, -2, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          style={{
            position: 'absolute',
            bottom: 10,
            left: -20,
            background: 'rgba(13,17,23,0.9)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(0,230,118,0.3)',
            color: '#00e676',
            fontWeight: 700,
            fontSize: '0.72rem',
            padding: '6px 12px',
            borderRadius: 12,
            boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
            transform: 'translateZ(50px)',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          ↓ 35% CO₂
        </motion.div>

        {/* Speed lines effect */}
        <motion.div
          animate={{ opacity: [0.3, 0.6, 0.3], x: [-10, 0, -10] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            left: -40,
            top: '40%',
            width: 30,
            height: 2,
            background: 'linear-gradient(90deg, transparent, rgba(0,230,118,0.5))',
            borderRadius: 2,
            transform: 'translateZ(30px)',
          }}
        />
        <motion.div
          animate={{ opacity: [0.2, 0.5, 0.2], x: [-15, 0, -15] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          style={{
            position: 'absolute',
            left: -50,
            top: '50%',
            width: 40,
            height: 2,
            background: 'linear-gradient(90deg, transparent, rgba(0,230,118,0.4))',
            borderRadius: 2,
            transform: 'translateZ(25px)',
          }}
        />
        <motion.div
          animate={{ opacity: [0.15, 0.4, 0.15], x: [-8, 0, -8] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          style={{
            position: 'absolute',
            left: -35,
            top: '60%',
            width: 25,
            height: 2,
            background: 'linear-gradient(90deg, transparent, rgba(0,230,118,0.3))',
            borderRadius: 2,
            transform: 'translateZ(20px)',
          }}
        />
      </motion.div>
    </div>
  );
}
