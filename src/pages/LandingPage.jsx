import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Leaf, Route, Brain, BarChart3, Truck, Zap, ArrowRight,
  TrendingDown, Fuel, DollarSign, Globe, Target, Lightbulb, Shield
} from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import GlowButton from '../components/ui/GlowButton';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import TruckScene3D from '../components/simulation/TruckScene3D';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="gradient-bg grid-bg" style={{ minHeight: '100vh', paddingTop: 80 }}>
      {/* ======= HERO SECTION ======= */}
      <section style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', padding: '60px 24px' }}>
        <div className="container-max" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }}>
          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="badge badge-green" style={{ marginBottom: 20 }}>
              <Leaf size={14} /> AI-Powered Green Logistics
            </div>

            <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: 20 }}>
              Optimize Your Fleet.{' '}
              <span className="gradient-green">Save The Planet.</span>{' '}
              <span style={{ fontSize: '0.8em' }}>🌍</span>
            </h1>

            <p style={{ fontSize: '1.1rem', color: '#8b949e', lineHeight: 1.7, marginBottom: 32, maxWidth: 520 }}>
              Reduce CO₂ emissions by up to <strong style={{ color: '#00e676' }}>35%</strong>,
              optimize delivery routes in real-time, and make your truck fleet smarter with AI-driven insights.
            </p>

            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 48 }}>
              <GlowButton onClick={() => navigate('/simulation')}>
                <Route size={18} /> Start Optimization
              </GlowButton>
              <GlowButton variant="outline" onClick={() => navigate('/dashboard')}>
                <BarChart3 size={18} /> View Dashboard
              </GlowButton>
            </div>

            {/* Mini Stats */}
            <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
              {[
                { value: 35, suffix: '%', label: 'CO₂ Reduced', icon: TrendingDown },
                { value: 28, suffix: '%', label: 'Fuel Saved', icon: Fuel },
                { value: 42, suffix: '%', label: 'Cost Cut', icon: DollarSign },
              ].map(({ value, suffix, label, icon: Icon }, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: 'rgba(0,230,118,0.08)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={18} color="#00e676" />
                  </div>
                  <div>
                    <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#00e676' }}>
                      <AnimatedCounter end={value} suffix={suffix} />
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#8b949e' }}>{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right - 3D Truck */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <TruckScene3D height={500} />
          </motion.div>
        </div>
      </section>

      {/* ======= FEATURES SECTION ======= */}
      <section className="section-padding">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: 60 }}
          >
            <div className="badge badge-green" style={{ marginBottom: 16 }}>
              <Zap size={14} /> Core Features
            </div>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: 16 }}>
              Everything You Need For{' '}
              <span className="gradient-green">Sustainable Logistics</span>
            </h2>
            <p style={{ color: '#8b949e', maxWidth: 600, margin: '0 auto', fontSize: '1.05rem' }}>
              Our AI platform analyzes routes, predicts emissions, and suggests optimizations to make your fleet greener.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            {[
              {
                icon: Route, color: '#00e676', title: '🚀 Smart Route Optimization',
                desc: 'TSP solver with 2-Opt improvement reduces total distance by up to 30%. Handles multi-stop routes with capacity constraints.',
              },
              {
                icon: Globe, color: '#00bfa5', title: '🌍 CO₂ Emission Engine',
                desc: 'Real-time emission calculations for diesel, electric & hybrid trucks. Before vs After comparison with detailed savings.',
              },
              {
                icon: Brain, color: '#00b0ff', title: '🤖 AI Predictions',
                desc: 'ML models predict delivery time, fuel consumption, and CO₂ emissions with R² > 0.93 accuracy.',
              },
              {
                icon: Leaf, color: '#69f0ae', title: '🌱 Green Score Engine',
                desc: 'Composite sustainability score (0-100) with actionable recommendations for fleet improvement.',
              },
            ].map(({ icon: Icon, color, title, desc }, i) => (
              <GlassCard key={i} delay={i * 0.1}>
                <div style={{
                  width: 50, height: 50, borderRadius: 14,
                  background: `${color}15`, display: 'flex',
                  alignItems: 'center', justifyContent: 'center', marginBottom: 16,
                }}>
                  <Icon size={24} color={color} />
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 10 }}>{title}</h3>
                <p style={{ color: '#8b949e', fontSize: '0.9rem', lineHeight: 1.6 }}>{desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* ======= IMPACT SECTION ======= */}
      <section className="section-padding" style={{ background: 'rgba(0,230,118,0.02)' }}>
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: 60 }}
          >
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: 16 }}>
              Real-World <span className="gradient-green">Impact</span>
            </h2>
            <p style={{ color: '#8b949e', maxWidth: 600, margin: '0 auto' }}>
              Projected annual savings for a fleet of 10 trucks
            </p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24 }}>
            {[
              { value: 12400, label: 'kg CO₂ Saved / Year', icon: '🌱', suffix: '' },
              { value: 4800, label: 'Liters Fuel Saved', icon: '⛽', suffix: '' },
              { value: 15600, label: 'USD Cost Reduction', icon: '💰', prefix: '$' },
              { value: 590, label: 'Trees Equivalent', icon: '🌳', suffix: '' },
            ].map(({ value, label, icon, suffix = '', prefix = '' }, i) => (
              <GlassCard key={i} delay={i * 0.1} style={{ textAlign: 'center', padding: 32 }}>
                <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>{icon}</div>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: '#00e676', marginBottom: 8 }}>
                  <AnimatedCounter end={value} prefix={prefix} suffix={suffix} duration={2500} />
                </div>
                <div style={{ color: '#8b949e', fontSize: '0.85rem', fontWeight: 500 }}>{label}</div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* ======= PITCH SECTION ======= */}
      <section className="section-padding">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: 60 }}
          >
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: 16 }}>
              Our <span className="gradient-green">Approach</span>
            </h2>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
            {[
              {
                step: '01', icon: Target, title: 'The Problem',
                desc: 'Transport accounts for 24% of global CO₂. Truck fleets waste 30%+ fuel on unoptimized routes.',
                color: '#ff5252',
              },
              {
                step: '02', icon: Lightbulb, title: 'Our Solution',
                desc: 'AI-powered route optimization with real-time CO₂ tracking and actionable eco-recommendations.',
                color: '#00e676',
              },
              {
                step: '03', icon: Zap, title: 'Innovation',
                desc: 'Combines VRP algorithms, ML prediction, and green scoring into one unified, beautiful platform.',
                color: '#00b0ff',
              },
              {
                step: '04', icon: Shield, title: 'Impact',
                desc: 'Aligns with SDGs, Smart City initiatives, and corporate ESG goals. Measurable sustainability.',
                color: '#7c4dff',
              },
            ].map(({ step, icon: Icon, title, desc, color }, i) => (
              <GlassCard key={i} delay={i * 0.12}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: `${color}18`, display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={22} color={color} />
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color, letterSpacing: 2 }}>STEP {step}</span>
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 10 }}>{title}</h3>
                <p style={{ color: '#8b949e', fontSize: '0.9rem', lineHeight: 1.6 }}>{desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* ======= CTA SECTION ======= */}
      <section className="section-padding" style={{ textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="container-max"
        >
          <div className="glass-card" style={{
            padding: '60px 40px',
            background: 'linear-gradient(135deg, rgba(0,230,118,0.05), rgba(0,191,165,0.05))',
            textAlign: 'center',
          }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 16 }}>
              Ready to Go <span className="gradient-green">Green</span>? 🌱
            </h2>
            <p style={{ color: '#8b949e', marginBottom: 32, maxWidth: 500, margin: '0 auto 32px' }}>
              Try the demo simulation with 5 delivery points in Casablanca and see the impact in real-time.
            </p>
            <GlowButton onClick={() => navigate('/simulation')}>
              <Truck size={18} /> Launch Demo Simulation <ArrowRight size={16} />
            </GlowButton>
          </div>
        </motion.div>
      </section>

      {/* ======= FOOTER ======= */}
      <footer style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '32px 24px',
        textAlign: 'center',
      }}>
        <div className="container-max" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#8b949e', fontSize: '0.85rem' }}>
            <Leaf size={16} color="#00e676" />
            Green Logistics Optimizer © 2024
          </div>
          <div style={{ display: 'flex', gap: 24, color: '#484f58', fontSize: '0.8rem' }}>
            <span>Built with 🤖 AI</span>
            <span>•</span>
            <span>React + Three.js + Leaflet</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
