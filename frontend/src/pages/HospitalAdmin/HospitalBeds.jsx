import React, { useState } from 'react';
import { Bed, Activity, UserPlus, CheckCircle2, AlertTriangle, ArrowRightLeft, Database } from 'lucide-react';

export const HospitalBeds = () => {
  const [admissionPatient, setAdmissionPatient] = useState('');
  const [admissionDept, setAdmissionDept] = useState('ICU');
  const [admissionResult, setAdmissionResult] = useState(null);

  const bedStats = [
    { type: 'ICU Beds', total: 45, occupied: 43, color: '#ef4444' },
    { type: 'Emergency Beds', total: 30, occupied: 25, color: '#f59e0b' },
    { type: 'General Wards', total: 250, occupied: 180, color: '#10b981' },
    { type: 'Reserved Buffer', total: 10, occupied: 2, color: '#028090' }
  ];

  const handleSmartAdmission = e => {
    e.preventDefault();
    if (!admissionPatient) return;
    const isICU = admissionDept === 'ICU';
    setAdmissionResult({
      patient: admissionPatient, dept: admissionDept,
      decision: isICU ? 'Refer' : 'Admit',
      message: isICU ? 'ICU Capacity > 95%. Refer to Safdarjung Hospital (15 ICU beds available).' : 'Bed available. Load acceptable — proceed with admission.',
      color: isICU ? '#f59e0b' : '#10b981'
    });
    setAdmissionPatient('');
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Bed Management & Admissions</h1>
        <p className="page-subtitle">Real-time bed tracking and Smart Admission Engine</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Bed inventory */}
        <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="section-header">
            <Bed size={17} color="#00a896" />
            <h2>Live Bed Inventory</h2>
          </div>
          <div style={{ padding: '16px 24px 24px', display: 'flex', flexDirection: 'column', gap: 20 }}>
            {bedStats.map(s => {
              const pct = Math.round((s.occupied / s.total) * 100);
              return (
                <div key={s.type}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 8 }}>
                    <div>
                      <p style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--text-main)' }}>{s.type}</p>
                      <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 2 }}>{s.occupied} / {s.total} occupied</p>
                    </div>
                    <span style={{ fontWeight: 900, fontSize: '1.1rem', color: s.color }}>{pct}%</span>
                  </div>
                  <div className="progress-bar" style={{ height: 8 }}>
                    <div style={{ height: '100%', width: `${pct}%`, borderRadius: 4, background: s.color, boxShadow: `0 0 10px ${s.color}60`, transition: 'width 0.6s ease' }} />
                  </div>
                </div>
              );
            })}

            <div style={{ marginTop: 8, padding: '14px', background: 'rgba(5,102,141,0.2)', border: '1px solid rgba(0,168,150,0.1)', borderRadius: 12 }}>
              <h3 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <Activity size={14} color="#00a896" />Smart Suggestions
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', gap: 8, fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  <AlertTriangle size={14} color="#f59e0b" style={{ flexShrink: 0, marginTop: 2 }} />
                  ICU load critical. Convert 5 General beds to step-down ICU.
                </div>
                <div style={{ display: 'flex', gap: 8, fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  <CheckCircle2 size={14} color="#10b981" style={{ flexShrink: 0, marginTop: 2 }} />
                  General ward stable. Proceed with scheduled elective surgeries.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Admission Engine */}
        <div className="glass-card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div className="section-header">
            <UserPlus size={17} color="#10b981" />
            <h2>Smart Admission Engine</h2>
          </div>
          <div style={{ padding: '16px 24px 24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 20, lineHeight: 1.6 }}>Evaluates hospital stress score, surge prediction, and nearby capacity before authorising admission.</p>
            <form onSubmit={handleSmartAdmission} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-dim)', marginBottom: 6, letterSpacing: '0.04em' }}>Patient Token / Name</label>
                <input required value={admissionPatient} onChange={e => setAdmissionPatient(e.target.value)} className="input-dark" placeholder="e.g. TKN-842 or Rahul S." />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-dim)', marginBottom: 6, letterSpacing: '0.04em' }}>Requested Department</label>
                <select value={admissionDept} onChange={e => setAdmissionDept(e.target.value)} className="input-dark">
                  <option>ICU</option><option>Emergency</option><option>General Ward</option><option>Pediatrics</option>
                </select>
              </div>
              <button type="submit" className="btn-success" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <Database size={15} /> Evaluate Admission Rule
              </button>
            </form>

            {admissionResult && (
              <div style={{ marginTop: 20, padding: '16px', background: `${admissionResult.color}0d`, border: `1px solid ${admissionResult.color}35`, borderRadius: 12 }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginBottom: 10 }}>Result for {admissionResult.patient} ({admissionResult.dept})</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <div style={{ padding: '5px 14px', background: admissionResult.color, borderRadius: 8, fontWeight: 900, fontSize: '0.85rem', color: 'white', letterSpacing: '0.06em' }}>{admissionResult.decision}</div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-main)', lineHeight: 1.5 }}>{admissionResult.message}</p>
                </div>
                {admissionResult.decision === 'Refer' ? (
                  <button onClick={() => alert(`🚑 Transfer to Safdarjung initiated!\nAmbulance ETA: 8 mins.`)} className="btn-ghost" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: '0.82rem' }}>
                    <ArrowRightLeft size={14} /> Setup Transfer Protocol
                  </button>
                ) : (
                  <button onClick={() => { alert(`✅ Admission Confirmed!\nPatient: ${admissionResult.patient}\nDept: ${admissionResult.dept}\nBed assigned.`); setAdmissionResult(null); }} className="btn-success" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: '0.82rem' }}>
                    <CheckCircle2 size={14} /> Confirm Admission
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
