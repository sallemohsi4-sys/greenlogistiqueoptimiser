import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Map, BarChart3, Menu, X, Database, Lightbulb } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const links = [
    { to: '/', label: 'Home', icon: Leaf },
    { to: '/solution', label: 'Solution', icon: Lightbulb },
    { to: '/simulation', label: 'Simulation', icon: Map },
    { to: '/dashboard', label: 'Dashboard', icon: BarChart3 },
    { to: '/data', label: 'Data', icon: Database },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50" style={{
      background: 'rgba(6, 8, 13, 0.85)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
    }}>
      <div className="container-max flex items-center justify-between" style={{ padding: '12px 24px' }}>
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 no-underline" style={{ textDecoration: 'none' }}>
          <div className="flex items-center justify-center" style={{
            width: 40, height: 40, borderRadius: 12,
            background: 'linear-gradient(135deg, #00e676, #00c853)',
          }}>
            <Leaf size={22} color="#06080d" />
          </div>
          <div>
            <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#e6edf3', lineHeight: 1.2 }}>
              GREEN<span style={{ color: '#00e676' }}>LOGISTICS</span>
            </div>
            <div style={{ fontSize: '0.65rem', color: '#8b949e', fontWeight: 500, letterSpacing: '1px' }}>
              OPTIMIZER
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map(({ to, label, icon: Icon }) => {
            const active = location.pathname === to;
            return (
              <Link key={to} to={to} style={{
                textDecoration: 'none',
                padding: '8px 18px',
                borderRadius: 10,
                fontSize: '0.88rem',
                fontWeight: active ? 600 : 500,
                color: active ? '#00e676' : '#8b949e',
                background: active ? 'rgba(0,230,118,0.08)' : 'transparent',
                display: 'flex', alignItems: 'center', gap: 8,
                transition: 'all 0.3s ease',
              }}>
                <Icon size={16} />
                {label}
              </Link>
            );
          })}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          style={{ background: 'none', border: 'none', color: '#e6edf3', cursor: 'pointer' }}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden"
            style={{
              background: 'rgba(6,8,13,0.95)',
              borderTop: '1px solid rgba(255,255,255,0.06)',
              overflow: 'hidden',
            }}
          >
            {links.map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to} onClick={() => setOpen(false)} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '14px 24px', textDecoration: 'none',
                color: location.pathname === to ? '#00e676' : '#8b949e',
                fontSize: '0.95rem', fontWeight: 500,
              }}>
                <Icon size={18} />
                {label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
