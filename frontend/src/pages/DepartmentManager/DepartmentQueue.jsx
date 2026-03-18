import React, { useState } from 'react';
import { Users, Clock, Stethoscope, ChevronUp, CheckCircle2, Bell } from 'lucide-react';

export const DepartmentQueue = () => {
  const [patients, setPatients] = useState([
    { id: 'P001', name: 'Kishan Mehta', token: 'TKN-839', waitMins: 45, severity: 'Critical', priorityScore: 9.8, condition: 'Chest Pain', status: 'Waiting' },
    { id: 'P002', name: 'Sanjay Rawat', token: 'TKN-835', waitMins: 70, severity: 'Moderate', priorityScore: 8.5, condition: 'Head Injury', status: 'Waiting' },
    { id: 'P003', name: 'Meena Patel', token: 'TKN-831', waitMins: 150, severity: 'Stable', priorityScore: 7.2, condition: 'Fever & Fatigue', status: 'Waiting' },
    { id: 'P004', name: 'Rohan Das', token: 'TKN-828', waitMins: 25, severity: 'Moderate', priorityScore: 6.1, condition: 'Fractured Arm', status: 'In Consultation' },
    { id: 'P005', name: 'Leela Singh', token: 'TKN-820', waitMins: 200, severity: 'Stable', priorityScore: 5.8, condition: 'Backache', status: 'Waiting' },
  ]);

  const callNext = id => setPatients(ps => ps.map(p => p.id === id ? { ...p, status: 'In Consultation' } : p));
  const markDone = id => setPatients(ps => ps.filter(p => p.id !== id));

  const severityColor = s => s === 'Critical' ? '#ef4444' : s === 'Moderate' ? '#f59e0b' : '#10b981';
  const severityBadge = s => s === 'Critical' ? 'badge-red' : s === 'Moderate' ? 'badge-orange' : 'badge-green';
  const waiting = patients.filter(p => p.status === 'Waiting');
  const inConsultation = patients.filter(p => p.status === 'In Consultation');

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Department Queue Manager</h1>
        <p className="page-subtitle">Adaptive OPD queue sorted by severity × wait time priority score</p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
        <div className="stat-card" style={{ borderTop: '2px solid rgba(0,168,150,0.4)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 8 }}>Waiting</p>
              <p style={{ fontSize: '2.2rem', fontWeight: 900, color: 'var(--text-main)', lineHeight: 1 }}>{waiting.length}</p>
            </div>
            <div style={{ width: 42, height: 42, borderRadius: 11, background: 'rgba(0,168,150,0.15)', border: '1px solid rgba(0,168,150,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Clock size={19} color="#00a896" />
            </div>
          </div>
        </div>
        <div className="stat-card" style={{ borderTop: '2px solid rgba(2,128,144,0.4)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 8 }}>In Consultation</p>
              <p style={{ fontSize: '2.2rem', fontWeight: 900, color: 'var(--text-main)', lineHeight: 1 }}>{inConsultation.length}</p>
            </div>
            <div style={{ width: 42, height: 42, borderRadius: 11, background: 'rgba(2,128,144,0.15)', border: '1px solid rgba(2,128,144,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Stethoscope size={19} color="#028090" />
            </div>
          </div>
        </div>
        <div className="stat-card" style={{ borderTop: '2px solid rgba(16,185,129,0.4)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 8 }}>Avg Wait Time</p>
              <p style={{ fontSize: '2.2rem', fontWeight: 900, color: 'var(--text-main)', lineHeight: 1 }}>~{Math.round(waiting.reduce((a, p) => a + p.waitMins, 0) / (waiting.length || 1))}m</p>
            </div>
            <div style={{ width: 42, height: 42, borderRadius: 11, background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Users size={19} color="#10b981" />
            </div>
          </div>
        </div>
      </div>

      {/* Queue Table */}
      <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="section-header" style={{ justifyContent: 'space-between' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ChevronUp size={17} color="#00a896" />
            Priority Queue (AI Sorted)
          </h2>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 500 }}>Score = Severity × Wait Factor</span>
        </div>
        <div>
          {patients.map((p, idx) => (
            <div key={p.id} style={{
              display: 'flex', alignItems: 'center', padding: '16px 24px', gap: 14, flexWrap: 'wrap',
              borderBottom: '1px solid rgba(0,168,150,0.1)',
              background: p.status === 'In Consultation' ? 'rgba(2,128,144,0.05)' : idx === 0 ? 'rgba(0,168,150,0.05)' : 'transparent',
              transition: 'background 0.2s'
            }}>
              {/* Rank */}
              <div style={{ width: 32, height: 32, borderRadius: 8, background: idx === 0 ? 'rgba(0,168,150,0.15)' : 'rgba(30,42,69,0.5)', border: `1px solid ${idx === 0 ? 'rgba(0,168,150,0.3)' : 'rgba(0,168,150,0.08)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '0.85rem', color: idx === 0 ? '#00a896' : 'var(--text-dim)', flexShrink: 0 }}>
                {idx + 1}
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 160 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <div style={{ width: 7, height: 7, borderRadius: '50%', background: severityColor(p.severity), boxShadow: `0 0 8px ${severityColor(p.severity)}`, animation: p.severity === 'Critical' ? 'pulse 1.5s infinite' : 'none' }} />
                  <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-main)' }}>{p.name}</span>
                  <span style={{ fontFamily: 'monospace', fontSize: '0.78rem', color: '#00a896', fontWeight: 700 }}>{p.token}</span>
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{p.condition} · Waited {p.waitMins >= 60 ? `${Math.floor(p.waitMins / 60)}h ${p.waitMins % 60}m` : `${p.waitMins}m`}</p>
              </div>

              {/* Score */}
              <div style={{ textAlign: 'center' }}>
                <div style={{ padding: '5px 12px', background: 'rgba(0,168,150,0.1)', border: '1px solid rgba(0,168,150,0.2)', borderRadius: 8 }}>
                  <p style={{ fontSize: '1.1rem', fontWeight: 900, color: '#00a896', lineHeight: 1 }}>{p.priorityScore}</p>
                  <p style={{ fontSize: '0.6rem', color: 'var(--text-muted)', marginTop: 2, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Score</p>
                </div>
              </div>

              {/* Status & Actions */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {p.status === 'In Consultation' ? (
                  <>
                    <span className="badge badge-purple">In Consult</span>
                    <button onClick={() => markDone(p.id)} className="btn-success" style={{ padding: '7px 14px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                      <CheckCircle2 size={13} /> Done
                    </button>
                  </>
                ) : (
                  <>
                    <span className={`badge ${severityBadge(p.severity)}`}>{p.severity}</span>
                    <button onClick={() => callNext(p.id)} className="btn-primary" style={{ padding: '7px 14px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Bell size={13} /> Call In
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
          {patients.length === 0 && (
            <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-dim)' }}>
              <CheckCircle2 size={40} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
              <p style={{ fontWeight: 600 }}>Queue is clear!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
