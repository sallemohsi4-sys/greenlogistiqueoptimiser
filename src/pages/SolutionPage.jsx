import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle, CheckCircle, ArrowRight, Truck, Fuel, Cloud,
  Route, Clock, DollarSign, Zap, Leaf, TrendingDown, BarChart3,
  Target, Lightbulb, Shield, ChevronDown, ChevronUp
} from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import GlowButton from '../components/ui/GlowButton';
import AnimatedCounter from '../components/ui/AnimatedCounter';

const fadeIn = { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } };

export default function SolutionPage() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(null);

  const problems = [
    { icon: Cloud, color: '#ff5252', title: 'Émissions CO₂ Élevées', desc: 'Le transport routier représente 24% des émissions mondiales de CO₂. Les flottes de camions non optimisées gaspillent des tonnes de carburant.', stat: '24%', statLabel: 'des émissions mondiales' },
    { icon: Route, color: '#ff9100', title: 'Routes Non Optimisées', desc: 'Les chauffeurs suivent des itinéraires séquentiels sans considérer la distance totale, causant 30% de km inutiles.', stat: '30%', statLabel: 'km gaspillés' },
    { icon: Fuel, color: '#ffd740', title: 'Gaspillage de Carburant', desc: 'Les trajets à vide, les détours et le trafic augmentent la consommation de carburant de manière significative.', stat: '40%', statLabel: 'surconsommation' },
    { icon: DollarSign, color: '#ff5252', title: 'Coûts Excessifs', desc: 'Les entreprises de transport perdent des milliers de dollars par an à cause de routes inefficaces et de retours à vide.', stat: '$15K', statLabel: 'pertes/an/flotte' },
  ];

  const solutions = [
    { icon: Route, color: '#00e676', title: 'Optimisation TSP + 2-Opt', desc: 'Algorithme Nearest-Neighbor + amélioration 2-Opt pour trouver le meilleur ordre de livraison, réduisant la distance totale.', impact: '-30% distance' },
    { icon: Cloud, color: '#00bfa5', title: 'Moteur CO₂ en Temps Réel', desc: 'Calcul précis des émissions selon le type de camion (diesel/électrique/hybride), la charge et la distance.', impact: '-35% CO₂' },
    { icon: Zap, color: '#00b0ff', title: 'Prédictions IA (ML)', desc: "Modèles de régression entraînés pour prédire le temps de livraison, la consommation et les émissions (R² > 0.93).", impact: 'R² = 0.96' },
    { icon: Leaf, color: '#69f0ae', title: 'Score Vert & Recommandations', desc: 'Score de durabilité (0-100) avec des recommandations concrètes: véhicules électriques, fusion de livraisons, etc.', impact: 'Score 0→100' },
  ];

  const beforeAfter = [
    { metric: 'Distance Totale', before: '58.9 km', after: '38.4 km', saving: '-34.8%', icon: Route, color: '#00e676' },
    { metric: 'Émissions CO₂', before: '84.7 kg', after: '55.2 kg', saving: '-34.8%', icon: Cloud, color: '#00bfa5' },
    { metric: 'Carburant Consommé', before: '31.6 L', after: '20.6 L', saving: '-34.8%', icon: Fuel, color: '#00b0ff' },
    { metric: 'Temps de Trajet', before: '2h 38min', after: '1h 42min', saving: '-35.4%', icon: Clock, color: '#69f0ae' },
    { metric: 'Coût du Trajet', before: '$70.68', after: '$46.08', saving: '-34.8%', icon: DollarSign, color: '#ffd740' },
    { metric: 'Score Vert', before: '32/100', after: '74/100', saving: '+131%', icon: Leaf, color: '#7c4dff' },
  ];

  const steps = [
    { num: '01', title: 'Saisie des Points', desc: "L'utilisateur entre les points de livraison sur la carte ou charge un scénario démo.", color: '#00b0ff' },
    { num: '02', title: 'Construction Matrice', desc: 'Le système calcule la matrice de distances Haversine entre tous les points.', color: '#00bfa5' },
    { num: '03', title: 'Algorithme TSP', desc: "Nearest-Neighbor trouve un premier itinéraire, puis 2-Opt l'améliore par échanges successifs.", color: '#00e676' },
    { num: '04', title: 'Calcul Émissions', desc: 'Le moteur CO₂ calcule les émissions avant et après optimisation selon le type de camion.', color: '#69f0ae' },
    { num: '05', title: 'Prédictions ML', desc: 'Les modèles IA prédisent temps, carburant et CO₂ pour la route optimisée.', color: '#ffd740' },
    { num: '06', title: 'Résultats & Score', desc: 'Affichage du Green Score, des économies réalisées et des recommandations éco.', color: '#7c4dff' },
  ];

  const faqs = [
    { q: "Comment fonctionne l'optimisation de route?", a: "Notre algorithme utilise une approche en 2 étapes: d'abord Nearest-Neighbor (plus proche voisin) pour une solution initiale, puis 2-Opt pour l'améliorer en testant des inversions de segments. Cela réduit la distance de 20-35%." },
    { q: 'Quels types de camions sont supportés?', a: 'Diesel (2.68 kg CO₂/L), Électrique (0.4 kg CO₂/kWh) et Hybride (60% diesel + 40% électrique). Chaque type a ses propres coefficients de consommation.' },
    { q: 'Comment est calculé le Green Score?', a: 'Le Green Score (0-100) combine 5 facteurs pondérés: réduction CO₂ (30%), efficacité carburant (20%), optimisation route (20%), type de camion (15%) et utilisation charge (15%).' },
    { q: "Quelle est la précision des prédictions IA?", a: "Nos modèles atteignent un R² > 0.93: Temps de livraison (R²=0.934), Consommation carburant (R²=0.962), Émissions CO₂ (R²=0.987)." },
  ];

  return (
    <div className="gradient-bg grid-bg" style={{ minHeight: '100vh', paddingTop: 80 }}>

      {/* HERO */}
      <section style={{ padding: '60px 24px 40px', textAlign: 'center' }}>
        <div className="container-max">
          <motion.div {...fadeIn}>
            <div className="badge badge-green" style={{ marginBottom: 16 }}><Lightbulb size={14} /> Notre Approche</div>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: 16 }}>
              Le Problème. <span className="gradient-green">La Solution.</span> L'Impact. 🌍
            </h1>
            <p style={{ color: '#8b949e', fontSize: '1.05rem', maxWidth: 650, margin: '0 auto', lineHeight: 1.7 }}>
              Découvrez comment notre plateforme transforme la logistique de transport en réduisant les émissions, les coûts et le temps de livraison grâce à l'intelligence artificielle.
            </p>
          </motion.div>
        </div>
      </section>

      {/* PROBLÈME */}
      <section className="section-padding" style={{ paddingTop: 40 }}>
        <div className="container-max">
          <motion.div {...fadeIn} style={{ marginBottom: 40 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(255,82,82,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <AlertTriangle size={22} color="#ff5252" />
              </div>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Le <span style={{ color: '#ff5252' }}>Problème</span></h2>
            </div>
            <p style={{ color: '#8b949e', maxWidth: 600 }}>Les flottes de camions non optimisées causent des dégâts environnementaux et économiques considérables.</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {problems.map((p, i) => (
              <GlassCard key={i} delay={i * 0.1} style={{ borderLeft: `3px solid ${p.color}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <p.icon size={22} color={p.color} />
                  <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{p.title}</h3>
                </div>
                <p style={{ color: '#8b949e', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: 14 }}>{p.desc}</p>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                  <span style={{ fontSize: '1.6rem', fontWeight: 900, color: p.color }}>{p.stat}</span>
                  <span style={{ fontSize: '0.75rem', color: '#484f58' }}>{p.statLabel}</span>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="section-padding" style={{ background: 'rgba(0,230,118,0.015)' }}>
        <div className="container-max">
          <motion.div {...fadeIn} style={{ marginBottom: 40 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(0,230,118,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CheckCircle size={22} color="#00e676" />
              </div>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Notre <span className="gradient-green">Solution</span></h2>
            </div>
            <p style={{ color: '#8b949e', maxWidth: 600 }}>Une plateforme IA complète qui optimise chaque aspect de votre flotte logistique.</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {solutions.map((s, i) => (
              <GlassCard key={i} delay={i * 0.1} style={{ borderLeft: `3px solid ${s.color}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <s.icon size={22} color={s.color} />
                  <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{s.title}</h3>
                </div>
                <p style={{ color: '#8b949e', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: 14 }}>{s.desc}</p>
                <div className="badge badge-green">{s.impact}</div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* COMMENT ÇA MARCHE */}
      <section className="section-padding">
        <div className="container-max">
          <motion.div {...fadeIn} style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 12 }}>Comment <span className="gradient-green">ça Marche</span>?</h2>
            <p style={{ color: '#8b949e', maxWidth: 500, margin: '0 auto' }}>6 étapes pour transformer vos livraisons</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
            {steps.map((s, i) => (
              <motion.div key={i} {...fadeIn} transition={{ delay: i * 0.08 }}
                style={{ position: 'relative', padding: 20, borderRadius: 16, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: s.color, opacity: 0.3, marginBottom: 8 }}>{s.num}</div>
                <h4 style={{ fontWeight: 700, marginBottom: 8, fontSize: '0.95rem' }}>{s.title}</h4>
                <p style={{ color: '#8b949e', fontSize: '0.78rem', lineHeight: 1.5 }}>{s.desc}</p>
                {i < steps.length - 1 && <div style={{ position: 'absolute', right: -10, top: '50%', color: '#484f58', display: 'none' }}><ArrowRight size={16} /></div>}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AVANT vs APRÈS */}
      <section className="section-padding" style={{ background: 'rgba(0,230,118,0.015)' }}>
        <div className="container-max">
          <motion.div {...fadeIn} style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 12 }}>
              <span style={{ color: '#ff5252' }}>Avant</span> vs <span className="gradient-green">Après</span> Optimisation
            </h2>
            <p style={{ color: '#8b949e', maxWidth: 500, margin: '0 auto' }}>Comparaison sur un scénario de 5 livraisons à Casablanca</p>
          </motion.div>

          {/* Comparison Table */}
          <GlassCard style={{ padding: 0, overflow: 'hidden', maxWidth: 800, margin: '0 auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'rgba(255,255,255,0.04)' }}>
                  <th style={{ padding: '14px 20px', textAlign: 'left', fontSize: '0.82rem', fontWeight: 600, color: '#8b949e' }}>Métrique</th>
                  <th style={{ padding: '14px 20px', textAlign: 'center', fontSize: '0.82rem', fontWeight: 700, color: '#ff5252' }}>❌ Avant</th>
                  <th style={{ padding: '14px 20px', textAlign: 'center', fontSize: '0.82rem', fontWeight: 700, color: '#00e676' }}>✅ Après</th>
                  <th style={{ padding: '14px 20px', textAlign: 'center', fontSize: '0.82rem', fontWeight: 700, color: '#00bfa5' }}>Économie</th>
                </tr>
              </thead>
              <tbody>
                {beforeAfter.map((row, i) => (
                  <motion.tr key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                    style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 10 }}>
                      <row.icon size={18} color={row.color} />
                      <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{row.metric}</span>
                    </td>
                    <td style={{ padding: '14px 20px', textAlign: 'center', color: '#ff5252', fontWeight: 600, fontSize: '0.95rem' }}>{row.before}</td>
                    <td style={{ padding: '14px 20px', textAlign: 'center', color: '#00e676', fontWeight: 700, fontSize: '0.95rem' }}>{row.after}</td>
                    <td style={{ padding: '14px 20px', textAlign: 'center' }}>
                      <span className="badge badge-green" style={{ fontWeight: 700 }}>↓ {row.saving}</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </GlassCard>

          {/* Visual before/after cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 20, marginTop: 40, alignItems: 'center', maxWidth: 900, margin: '40px auto 0' }}>
            {/* Before */}
            <GlassCard style={{ borderTop: '3px solid #ff5252', textAlign: 'center', padding: 28 }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#ff5252', marginBottom: 12, letterSpacing: 1 }}>❌ SANS OPTIMISATION</div>
              <img src="/truck.png" alt="Before" style={{ width: '80%', margin: '0 auto 16px', display: 'block', borderRadius: 10, filter: 'grayscale(50%) brightness(0.7)', opacity: 0.8 }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[{ l: 'Route', v: '58.9 km' }, { l: 'CO₂', v: '84.7 kg' }, { l: 'Coût', v: '$70.68' }, { l: 'Temps', v: '2h 38min' }].map((x, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span style={{ color: '#8b949e' }}>{x.l}</span>
                    <span style={{ color: '#ff5252', fontWeight: 600 }}>{x.v}</span>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Arrow */}
            <motion.div animate={{ x: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
              <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'linear-gradient(135deg, #00e676, #00c853)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 30px rgba(0,230,118,0.3)' }}>
                <ArrowRight size={28} color="#06080d" />
              </div>
            </motion.div>

            {/* After */}
            <GlassCard style={{ borderTop: '3px solid #00e676', textAlign: 'center', padding: 28, boxShadow: '0 0 30px rgba(0,230,118,0.08)' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#00e676', marginBottom: 12, letterSpacing: 1 }}>✅ AVEC OPTIMISATION</div>
              <img src="/truck.png" alt="After" style={{ width: '80%', margin: '0 auto 16px', display: 'block', borderRadius: 10, filter: 'drop-shadow(0 0 12px rgba(0,230,118,0.3))' }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[{ l: 'Route', v: '38.4 km' }, { l: 'CO₂', v: '55.2 kg' }, { l: 'Coût', v: '$46.08' }, { l: 'Temps', v: '1h 42min' }].map((x, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span style={{ color: '#8b949e' }}>{x.l}</span>
                    <span style={{ color: '#00e676', fontWeight: 700 }}>{x.v}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section className="section-padding">
        <div className="container-max">
          <motion.div {...fadeIn} style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 12 }}>Impact <span className="gradient-green">Annuel</span> Estimé</h2>
            <p style={{ color: '#8b949e' }}>Pour une flotte de 10 camions, 10 trajets/jour</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
            {[
              { icon: '🌱', value: 12400, unit: 'kg', label: 'CO₂ Économisé / An' },
              { icon: '⛽', value: 4800, unit: 'L', label: 'Carburant Économisé' },
              { icon: '💰', value: 15600, unit: '$', label: 'Réduction des Coûts' },
              { icon: '🌳', value: 590, unit: '', label: 'Arbres Équivalents' },
              { icon: '🚛', value: 2500, unit: '', label: 'Trajets Optimisés' },
            ].map((s, i) => (
              <GlassCard key={i} delay={i * 0.1} style={{ textAlign: 'center', padding: 28 }}>
                <div style={{ fontSize: '2.2rem', marginBottom: 8 }}>{s.icon}</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#00e676' }}>
                  <AnimatedCounter end={s.value} suffix={s.unit ? ` ${s.unit}` : ''} duration={2500} />
                </div>
                <div style={{ fontSize: '0.8rem', color: '#8b949e', fontWeight: 500 }}>{s.label}</div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding" style={{ background: 'rgba(0,230,118,0.015)' }}>
        <div className="container-max" style={{ maxWidth: 750 }}>
          <motion.div {...fadeIn} style={{ textAlign: 'center', marginBottom: 40 }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 12 }}>Questions <span className="gradient-green">Fréquentes</span></h2>
          </motion.div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {faqs.map((f, i) => (
              <motion.div key={i} {...fadeIn} transition={{ delay: i * 0.08 }}>
                <div className="glass-card" onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{ padding: '16px 20px', cursor: 'pointer' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.92rem' }}>{f.q}</span>
                    {openFaq === i ? <ChevronUp size={18} color="#00e676" /> : <ChevronDown size={18} color="#8b949e" />}
                  </div>
                  {openFaq === i && (
                    <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                      style={{ color: '#8b949e', fontSize: '0.85rem', lineHeight: 1.6, marginTop: 12, paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                      {f.a}
                    </motion.p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding" style={{ textAlign: 'center' }}>
        <motion.div {...fadeIn} className="container-max">
          <GlassCard style={{ padding: '50px 32px', background: 'linear-gradient(135deg, rgba(0,230,118,0.05), rgba(0,191,165,0.04))' }}>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: 12 }}>Prêt à <span className="gradient-green">Optimiser</span>? 🚛</h2>
            <p style={{ color: '#8b949e', marginBottom: 28, maxWidth: 450, margin: '0 auto 28px' }}>Testez la simulation avec 5 points de livraison à Casablanca et voyez les résultats en temps réel.</p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <GlowButton onClick={() => navigate('/simulation')}><Truck size={18} /> Lancer la Simulation</GlowButton>
              <GlowButton variant="outline" onClick={() => navigate('/dashboard')}><BarChart3 size={18} /> Voir le Dashboard</GlowButton>
            </div>
          </GlassCard>
        </motion.div>
      </section>

      <div style={{ height: 40 }} />
    </div>
  );
}
