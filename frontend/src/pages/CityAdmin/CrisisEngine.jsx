import React, { useState } from 'react';
import { ShieldAlert, Activity, Wifi, Radio, AlertOctagon, CheckSquare, Square, BellRing } from 'lucide-react';

export const CrisisEngine = () => {
  const [protocols, setProtocols] = useState([
    { id: 'PRT-1', name: 'Halt Non-Emergency Surgeries', active: true },
    { id: 'PRT-2', name: 'Deploy Reserve Oxygen Tanks', active: true },
    { id: 'PRT-3', name: 'Activate Volunteer Medical Staff', active: false },
    { id: 'PRT-4', name: 'Convert General Wards to ICU', active: false },
  ]);
  const [triggers, setTriggers] = useState([
    { metric: 'City-wide ICU Occupancy', threshold: '> 90%', current: '94%', crossed: true },
    { metric: 'Ambulance Diversion Rate', threshold: '> 30%', current: '35%', crossed: true },
    { metric: 'Oxygen Buffer Stock', threshold: '< 24 hours', current: '36 hours', crossed: false },
  ]);

  const isCrisisActive = triggers.some(t => t.crossed);
  const toggleProtocol = id => setProtocols(ps => ps.map(p => p.id === id ? { ...p, active: !p.active } : p));
  const handleCrisisToggle = () => setTriggers(ts => ts.map(t => ({ ...t, crossed: !isCrisisActive })));
  const handleBroadcast = () => {
    const names = protocols.filter(p => p.active).map(p => p.name).join('\n• ');
    alert(`📡 Broadcast sent!\n\nActive Protocols:\n• ${names || 'None'}`);
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Crisis Mode Engine</h1>
        <p className="page-subtitle">Automated emergency triggering and protocol activation system</p>
      </div>

      {/* Status Banner */}
      <div style={{
        padding: '20px 24px', borderRadius: 16, marginBottom: 24,
        background: isCrisisActive ? 'rgba(239,68,68,0.08)' : 'rgba(16,185,129,0.07)',
        border: `1px solid ${isCrisisActive ? 'rgba(239,68,68,0.3)' : 'rgba(16,185,129,0.25)'}`,
        display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap'
      }}>
        <div style={{
          width: 56, height: 56, borderRadius: '50%',
          background: isCrisisActive ? 'rgba(239,68,68,0.15)' : 'rgba(16,185,129,0.15)',
          border: `2px solid ${isCrisisActive ? 'rgba(239,68,68,0.4)' : 'rgba(16,185,129,0.4)'}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
        }}>
          {isCrisisActive
            ? <AlertOctagon size={26} color="#ef4444" style={{ animation: 'pulse 1.5s infinite' }} />
            : <ShieldAlert size={26} color="#10b981" />
          }
        </div>
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 900, color: isCrisisActive ? '#f87171' : '#34d399', letterSpacing: '-0.01em' }}>
            {isCrisisActive ? '🔴 CRISIS PROTOCOL ACTIVE — LEVEL RED' : '🟢 CITY STATUS: NORMAL'}
          </h2>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4, lineHeight: 1.5 }}>
            {isCrisisActive ? 'Multiple thresholds exceeded. Emergency protocols engaged automatically.' : 'All city health metrics within acceptable operational parameters.'}
          </p>
        </div>
        <button onClick={handleCrisisToggle} className={isCrisisActive ? 'btn-danger' : 'btn-ghost'} style={{ flexShrink: 0, fontSize: '0.85rem' }}>
          {isCrisisActive ? 'Override & Deactivate' : 'Manual Trigger'}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Auto Triggers */}
        <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="section-header" style={{ justifyContent: 'space-between' }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Activity size={17} color="#028090" />Automated Triggers
            </h2>
            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#028090', background: 'rgba(2,128,144,0.1)', border: '1px solid rgba(2,128,144,0.25)', borderRadius: 20, padding: '3px 10px' }}>AI Monitoring</span>
          </div>
          <div style={{ padding: '8px 8px 16px' }}>
            {triggers.map((t, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', borderRadius: 10, transition: 'background 0.15s' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: t.crossed ? '#ef4444' : '#10b981', boxShadow: `0 0 8px ${t.crossed ? '#ef4444' : '#10b981'}`, flexShrink: 0, animation: t.crossed ? 'pulse 1.5s infinite' : 'none' }} />
                  <div>
                    <p style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '0.875rem' }}>{t.metric}</p>
                    <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 2 }}>Threshold: <span style={{ color: 'var(--text-dim)', fontWeight: 600 }}>{t.threshold}</span></p>
                  </div>
                </div>
                <div style={{ padding: '5px 12px', background: t.crossed ? 'rgba(239,68,68,0.1)' : 'rgba(100,116,139,0.1)', border: `1px solid ${t.crossed ? 'rgba(239,68,68,0.3)' : 'rgba(100,116,139,0.2)'}`, borderRadius: 8, fontSize: '0.82rem', fontWeight: 700, color: t.crossed ? '#f87171' : 'var(--text-dim)' }}>
                  {t.current}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Protocols */}
        <div className="glass-card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div className="section-header">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Radio size={17} color="#f59e0b" />Emergency Response Actions
            </h2>
          </div>
          <div style={{ flex: 1, padding: '8px 12px 12px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {protocols.map(p => (
              <button key={p.id} onClick={() => toggleProtocol(p.id)} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 10, width: '100%', textAlign: 'left', cursor: 'pointer', transition: 'all 0.15s',
                background: p.active ? 'rgba(245,158,11,0.08)' : 'rgba(10,15,30,0.4)',
                border: `1px solid ${p.active ? 'rgba(245,158,11,0.3)' : 'rgba(0,168,150,0.1)'}`,
              }}>
                <span style={{ color: p.active ? '#f59e0b' : 'var(--text-dim)', flexShrink: 0 }}>
                  {p.active ? <CheckSquare size={18} /> : <Square size={18} />}
                </span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 600, fontSize: '0.875rem', color: p.active ? '#fbbf24' : 'var(--text-muted)' }}>{p.name}</p>
                  {p.active && <p style={{ fontSize: '0.7rem', color: '#92400e', marginTop: 2, display: 'flex', alignItems: 'center', gap: 4 }}><Wifi size={10} />Broadcasted to network</p>}
                </div>
              </button>
            ))}
          </div>
          <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(0,168,150,0.1)' }}>
            <button onClick={handleBroadcast} style={{
              width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              padding: '12px', background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)',
              borderRadius: 10, color: '#f87171', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer',
              transition: 'all 0.2s'
            }}>
              <BellRing size={15} /> Broadcast General Alert to All Facilities
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
