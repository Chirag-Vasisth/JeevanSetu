import React, { useState } from 'react';
import { AlertOctagon, ArrowRightLeft, ShieldAlert, Zap, TrendingUp, CheckCircle2 } from 'lucide-react';

export const CityDiversion = () => {
  const [surgeActive, setSurgeActive] = useState(false);
  const [surgePercentage, setSurgePercentage] = useState(20);
  const [diversionStatus, setDiversionStatus] = useState('pending');

  const overloaded = { name: 'AIIMS Delhi', load: 92, icu: 0, waiting: 184 };
  const alternative = { name: 'Lok Nayak Hospital', load: 45, icu: 15, waiting: 32 };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">City-Wide Diversion Engine</h1>
        <p className="page-subtitle">Manage network load distribution and simulate crisis scenarios</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Diversion Panel */}
        <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="section-header" style={{ justifyContent: 'space-between' }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <ArrowRightLeft size={17} color="#028090" />Diversion Recommendations
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 10px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 20 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#ef4444', animation: 'pulse 1.5s infinite', display: 'inline-block' }} />
              <span style={{ fontSize: '0.72rem', color: '#f87171', fontWeight: 700 }}>1 Alert</span>
            </div>
          </div>

          <div style={{ padding: '16px 20px', flex: 1 }}>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 20, lineHeight: 1.6 }}>Critical load imbalance detected. Approving will restrict non-emergency bookings at the overloaded facility.</p>

            <div style={{ display: 'flex', gap: 12, alignItems: 'stretch', marginBottom: 20 }}>
              {/* Overloaded */}
              <div style={{ flex: 1, background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 12, padding: '16px', textAlign: 'center' }}>
                <AlertOctagon size={22} color="#ef4444" style={{ marginBottom: 8 }} />
                <h3 style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '0.9rem', marginBottom: 4 }}>{overloaded.name}</h3>
                <p style={{ fontSize: '2rem', fontWeight: 900, color: '#ef4444', lineHeight: 1 }}>{overloaded.load}%</p>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginTop: 4 }}>Stress Load</p>
                <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: 12, paddingTop: 12, borderTop: '1px solid rgba(239,68,68,0.15)' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>ICU: <b style={{ color: '#f87171' }}>{overloaded.icu}</b></span>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Wait: <b style={{ color: '#f87171' }}>{overloaded.waiting}</b></span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 6 }}>
                <div style={{ height: 24, width: 1, background: 'rgba(0,168,150,0.2)' }} />
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(0,168,150,0.08)', border: '1px solid rgba(0,168,150,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ArrowRightLeft size={14} color="#00a896" />
                </div>
                <div style={{ height: 24, width: 1, background: 'rgba(0,168,150,0.2)' }} />
              </div>

              {/* Alternative */}
              <div style={{ flex: 1, background: 'rgba(16,185,129,0.07)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 12, padding: '16px', textAlign: 'center' }}>
                <ShieldAlert size={22} color="#10b981" style={{ marginBottom: 8 }} />
                <h3 style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '0.9rem', marginBottom: 4 }}>{alternative.name}</h3>
                <p style={{ fontSize: '2rem', fontWeight: 900, color: '#10b981', lineHeight: 1 }}>{alternative.load}%</p>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginTop: 4 }}>Stress Load</p>
                <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: 12, paddingTop: 12, borderTop: '1px solid rgba(16,185,129,0.15)' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>ICU: <b style={{ color: '#34d399' }}>{alternative.icu}</b></span>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Wait: <b style={{ color: '#34d399' }}>{alternative.waiting}</b></span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              {diversionStatus === 'approved' ? (
                <div style={{ flex: 1, padding: '11px', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: '0.85rem', fontWeight: 600, color: '#34d399' }}>
                  <CheckCircle2 size={16} /> Diversion Enforced
                </div>
              ) : diversionStatus === 'dismissed' ? (
                <div style={{ flex: 1, padding: '11px', background: 'rgba(100,116,139,0.1)', border: '1px solid rgba(100,116,139,0.2)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-dim)' }}>
                  Alert Dismissed
                </div>
              ) : (<>
                <button onClick={() => { setDiversionStatus('approved'); alert('✅ Diversion approved! AIIMS Delhi non-emergency bookings restricted.'); }} className="btn-primary" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: '0.85rem' }}>
                  <CheckCircle2 size={15} /> Approve & Enforce
                </button>
                <button onClick={() => setDiversionStatus('dismissed')} className="btn-ghost" style={{ padding: '10px 16px', fontSize: '0.85rem' }}>Dismiss</button>
              </>)}
            </div>
          </div>
        </div>

        {/* Surge Panel */}
        <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="section-header">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Zap size={17} color="#f59e0b" />Emergency Surge Simulator
            </h2>
          </div>
          <div style={{ padding: '16px 20px' }}>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginBottom: 20, lineHeight: 1.6 }}>Simulate a mass casualty event to forecast city-wide resource depletion and identify bottlenecks before they happen.</p>

            <div style={{ marginBottom: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Surge Intensity</label>
                <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#f59e0b' }}>+{surgePercentage}%</span>
              </div>
              <input type="range" min="10" max="100" step="5" value={surgePercentage}
                onChange={e => setSurgePercentage(parseInt(e.target.value))}
                style={{ width: '100%', appearance: 'none', height: 6, borderRadius: 3, background: `linear-gradient(to right, #f59e0b ${surgePercentage}%, rgba(30,42,69,0.8) ${surgePercentage}%)`, cursor: 'pointer', outline: 'none' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: '0.72rem', color: 'var(--text-dim)', fontWeight: 500 }}>
                <span>Minor (+10%)</span><span>Moderate (+50%)</span><span style={{ color: '#f87171' }}>Extreme (+100%)</span>
              </div>
            </div>

            {surgeActive ? (
              <div style={{ background: 'rgba(10,15,30,0.3)', border: '1px solid rgba(0,168,150,0.15)', borderRadius: 12, padding: 16 }}>
                <h3 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <TrendingUp size={15} color="#f59e0b" />Forecasted Impact ({surgePercentage}% Spike)
                </h3>
                {[
                  { label: 'ICU Bed Depletion', value: `${Math.max(1, 12 - surgePercentage / 10).toFixed(1)} Hours`, color: '#ef4444', pct: 90 },
                  { label: 'Oxygen Depletion', value: `${Math.max(2, 24 - surgePercentage / 5).toFixed(1)} Hours`, color: '#f59e0b', pct: 75 },
                  { label: 'Staff Overload Risk', value: 'High (1:45)', color: '#028090', pct: 85 }
                ].map(item => (
                  <div key={item.label} style={{ marginBottom: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: '0.78rem', fontWeight: 500 }}>
                      <span style={{ color: 'var(--text-muted)' }}>{item.label}</span>
                      <span style={{ color: item.color, fontWeight: 700 }}>{item.value}</span>
                    </div>
                    <div className="progress-bar" style={{ height: 6 }}>
                      <div style={{ height: '100%', width: `${item.pct}%`, borderRadius: 3, background: item.color, boxShadow: `0 0 8px ${item.color}60` }} />
                    </div>
                  </div>
                ))}
                <button onClick={() => setSurgeActive(false)} className="btn-ghost" style={{ width: '100%', marginTop: 8, fontSize: '0.82rem' }}>Clear Simulation</button>
              </div>
            ) : (
              <button onClick={() => setSurgeActive(true)} className="btn-danger" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <Zap size={15} /> Run Prediction Model
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
