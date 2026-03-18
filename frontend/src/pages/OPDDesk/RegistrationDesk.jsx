import React, { useState } from 'react';
import { UserPlus, Hash, Stethoscope, AlertTriangle, CheckCircle2, ClipboardList } from 'lucide-react';

export const RegistrationDesk = () => {
  const [form, setForm] = useState({ name: '', age: '', gender: 'Male', dept: 'General Medicine', symptoms: '', severity: 'Moderate' });
  const [registered, setRegistered] = useState(null);
  const [recentTokens, setRecentTokens] = useState([
    { token: 'TKN-839', name: 'Suresh K.', dept: 'Cardiology', severity: 'Critical', time: '5m ago' },
    { token: 'TKN-840', name: 'Anita P.', dept: 'Neurology', severity: 'Moderate', time: '8m ago' },
    { token: 'TKN-841', name: 'Dev R.', dept: 'General', severity: 'Stable', time: '12m ago' },
  ]);

  const severityColor = s => s === 'Critical' ? '#ef4444' : s === 'Moderate' ? '#f59e0b' : '#10b981';
  const severityBadge = s => s === 'Critical' ? 'badge-red' : s === 'Moderate' ? 'badge-orange' : 'badge-green';

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.name || !form.age) return;
    const token = `TKN-${842 + recentTokens.length}`;
    const newReg = { ...form, token, time: 'Just now', queuePos: recentTokens.length + 1 };
    setRegistered(newReg);
    setRecentTokens(prev => [{ token, name: form.name, dept: form.dept, severity: form.severity, time: 'Just now' }, ...prev]);
    setForm({ name: '', age: '', gender: 'Male', dept: 'General Medicine', symptoms: '', severity: 'Moderate' });
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">OPD Registration Desk</h1>
        <p className="page-subtitle">Generate adaptive priority tokens based on severity and clinical urgency</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '38% 1fr', gap: 20 }}>
        {/* Form */}
        <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="section-header">
            <UserPlus size={17} color="#00a896" />
            <h2>New Patient Intake</h2>
          </div>
          <form onSubmit={handleSubmit} style={{ padding: '16px 20px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-dim)', marginBottom: 6, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Full Name</label>
              <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="input-dark" placeholder="Patient full name" />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-dim)', marginBottom: 6, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Age</label>
                <input required type="number" min="1" max="120" value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} className="input-dark" placeholder="Age" />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-dim)', marginBottom: 6, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Gender</label>
                <select value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })} className="input-dark">
                  <option>Male</option><option>Female</option><option>Other</option>
                </select>
              </div>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-dim)', marginBottom: 6, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Department</label>
              <select value={form.dept} onChange={e => setForm({ ...form, dept: e.target.value })} className="input-dark">
                <option>General Medicine</option><option>Cardiology</option><option>Neurology</option>
                <option>Orthopedics</option><option>Pediatrics</option><option>Emergency</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-dim)', marginBottom: 6, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Severity</label>
              <div style={{ display: 'flex', gap: 8 }}>
                {['Stable', 'Moderate', 'Critical'].map(s => (
                  <button key={s} type="button" onClick={() => setForm({ ...form, severity: s })} style={{
                    flex: 1, padding: '8px', borderRadius: 8, fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer', transition: 'all 0.15s',
                    background: form.severity === s ? `${severityColor(s)}18` : 'var(--bg-input)',
                    border: `1px solid ${form.severity === s ? severityColor(s) + '50' : 'var(--border-glass)'}`,
                    color: form.severity === s ? severityColor(s) : 'var(--text-muted)'
                  }}>{s}</button>
                ))}
              </div>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-dim)', marginBottom: 6, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Presenting Symptoms</label>
              <textarea value={form.symptoms} onChange={e => setForm({ ...form, symptoms: e.target.value })} className="input-dark" placeholder="Brief description of symptoms..." style={{ resize: 'none', minHeight: 70 }} />
            </div>
            <button type="submit" className="btn-primary" style={{ marginTop: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <Hash size={15} /> Generate Priority Token
            </button>
          </form>
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {registered && (
            <div style={{ padding: '20px 24px', background: 'linear-gradient(135deg, rgba(0,168,150,0.15), rgba(2,128,144,0.1))', border: '1px solid rgba(0,168,150,0.3)', borderRadius: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <CheckCircle2 size={22} color="#10b981" />
                <h3 style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '1rem' }}>Patient Successfully Registered</h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
                <div style={{ padding: '14px', background: 'var(--bg-input)', borderRadius: 10, textAlign: 'center' }}>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', fontWeight: 600, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Token</p>
                  <p style={{ fontSize: '1.4rem', fontWeight: 900, color: '#00a896', letterSpacing: '-0.02em' }}>{registered.token}</p>
                </div>
                <div style={{ padding: '14px', background: 'var(--bg-input)', borderRadius: 10, textAlign: 'center' }}>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', fontWeight: 600, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Queue Position</p>
                  <p style={{ fontSize: '1.4rem', fontWeight: 900, color: '#028090', letterSpacing: '-0.02em' }}>#{registered.queuePos}</p>
                </div>
                <div style={{ padding: '14px', background: 'var(--bg-input)', borderRadius: 10, textAlign: 'center' }}>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', fontWeight: 600, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Severity</p>
                  <span className={`badge ${severityBadge(registered.severity)}`}>{registered.severity}</span>
                </div>
              </div>
            </div>
          )}

          {/* Recent tokens */}
          <div className="glass-card" style={{ padding: 0, overflow: 'hidden', flex: 1 }}>
            <div className="section-header">
              <ClipboardList size={17} color="#028090" />
              <h2>Recent Token Queue</h2>
            </div>
            <div>
              {recentTokens.slice(0, 6).map(t => (
                <div key={t.token} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', borderBottom: '1px solid rgba(56,189,248,0.06)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: severityColor(t.severity), boxShadow: `0 0 8px ${severityColor(t.severity)}`, animation: t.severity === 'Critical' ? 'pulse 1.5s infinite' : 'none' }} />
                    <div>
                      <p style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '0.875rem' }}>{t.name}</p>
                      <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{t.dept} · {t.time}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#00a896', fontFamily: 'monospace' }}>{t.token}</span>
                    <span className={`badge ${severityBadge(t.severity)}`}>{t.severity}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
