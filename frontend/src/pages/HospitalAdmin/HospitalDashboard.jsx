import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Activity, Users, Bed, Stethoscope, AlertTriangle, RefreshCw, Plus, ShieldAlert, TrendingUp, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StatCard = ({ title, value, desc, icon, color, badge }) => (
  <div className="stat-card">
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 10 }}>{title}</p>
        <p style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--text-main)', lineHeight: 1, letterSpacing: '-0.03em' }}>{value}</p>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 8, fontWeight: 500 }}>{desc}</p>
      </div>
      <div>
        <div style={{ width: 46, height: 46, borderRadius: 13, background: `${color}18`, border: `1px solid ${color}35`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {React.cloneElement(icon, { size: 22, color })}
        </div>
        {badge && <div style={{ marginTop: 8, padding: '3px 8px', background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 6, fontSize: '0.62rem', color: '#f87171', fontWeight: 700, textAlign: 'center', letterSpacing: '0.04em' }}>CRITICAL</div>}
      </div>
    </div>
  </div>
);

export const HospitalDashboard = () => {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/hospital/demo').catch(() => ({
        data: {
          hospitalName: 'AIIMS Delhi',
          stressScore: 87,
          opdWaiting: 142,
          availableBeds: { icu: 2, general: 15, emergency: 1 },
          onDutyDoctors: 45,
          recentAdmissions: [
            { id: '1', patient: 'Rahul S.', department: 'Cardiology', time: '10 mins ago', status: 'Admitted' },
            { id: '2', patient: 'Priya M.', department: 'Emergency', time: '25 mins ago', status: 'Critical' },
            { id: '3', patient: 'Amit K.', department: 'Neurology', time: '1 hr ago', status: 'Admitted' }
          ]
        }
      }));
      setData(response.data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchDashboardData(); }, []);

  if (loading || !data) return (
    <div style={{ height: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16 }}>
      <div style={{ width: 48, height: 48, border: '3px solid rgba(0,168,150,0.2)', borderTopColor: '#00a896', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Loading hospital data...</p>
    </div>
  );

  const stressColor = data.stressScore >= 85 ? '#ef4444' : data.stressScore >= 60 ? '#f59e0b' : '#10b981';

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="page-title">{data.hospitalName}</h1>
          <p className="page-subtitle">Real-time capacity and resource monitoring</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={() => alert('🛏️ Emergency bed request sent to Bed Management.')} className="btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem' }}>
            <Plus size={15} /> Emergency Bed
          </button>
          <button onClick={() => navigate('/hospital/admissions')} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem' }}>
            <UserPlus size={15} /> Admit Patient
          </button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
        {/* Stress Score */}
        <div className="stat-card" style={{ borderTop: `2px solid ${stressColor}60` }}>
          <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 6 }}>Capacity Stress</p>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, marginBottom: 6 }}>
            <p style={{ fontSize: '3rem', fontWeight: 900, lineHeight: 1, letterSpacing: '-0.03em', color: stressColor }}>{data.stressScore}</p>
            <span style={{ fontSize: '1.2rem', color: 'var(--text-muted)', fontWeight: 500, marginBottom: 4 }}>/100</span>
          </div>
          {data.stressScore >= 85 && (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: 20, fontSize: '0.7rem', color: '#f87171', fontWeight: 700 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#ef4444', display: 'inline-block', animation: 'pulse 1.5s infinite' }} />
              CRITICAL LOAD
            </div>
          )}
        </div>
        <StatCard title="OPD Waiting" value={data.opdWaiting} desc="Current queue length" icon={<Users />} color="#028090" />
        <StatCard title="Available Beds" value={data.availableBeds.icu + data.availableBeds.general + data.availableBeds.emergency} desc={`${data.availableBeds.icu} ICU · ${data.availableBeds.emergency} ER`} icon={<Bed />} color="#00a896" />
        <StatCard title="On-Duty Doctors" value={data.onDutyDoctors} desc="Across 12 departments" icon={<Stethoscope />} color="#10b981" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* OPD Queue snapshot */}
        <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="section-header" style={{ justifyContent: 'space-between' }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Activity size={17} color="#00a896" />Adaptive OPD Queue
            </h2>
            <button onClick={() => navigate('/hospital/beds')} style={{ fontSize: '0.78rem', color: '#00a896', cursor: 'pointer', background: 'none', border: 'none', fontWeight: 600 }}>View Full →</button>
          </div>
          <div style={{ padding: '12px 20px 20px' }}>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: 14 }}>Auto-sorted by Severity × Wait Time score</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { name: 'Kishan M.', dep: 'Cardiology', wait: '45m', score: 9.8, color: '#ef4444' },
                { name: 'Sanjay R.', dep: 'Neurology', wait: '1h 10m', score: 8.5, color: '#f59e0b' },
                { name: 'Meena P.', dep: 'General', wait: '2h 30m', score: 7.2, color: '#028090' }
              ].map((p, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', background: 'rgba(5,102,141,0.2)', borderRadius: 10, border: '1px solid rgba(0,168,150,0.1)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 30, height: 30, borderRadius: 8, background: `${p.color}18`, border: `1px solid ${p.color}35`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 800, color: p.color }}>{i + 1}</div>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: '0.875rem', color: '#f1f5f9' }}>{p.name}</p>
                      <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>{p.dep} · Waited {p.wait}</p>
                    </div>
                  </div>
                  <div style={{ padding: '4px 10px', background: `${p.color}15`, border: `1px solid ${p.color}30`, borderRadius: 8, fontSize: '0.78rem', fontWeight: 700, color: p.color }}>{p.score}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Admissions */}
        <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="section-header" style={{ justifyContent: 'space-between' }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <ShieldAlert size={17} color="#028090" />Smart Admissions
            </h2>
            <button onClick={() => navigate('/hospital/admissions')} style={{ fontSize: '0.78rem', color: '#028090', cursor: 'pointer', background: 'none', border: 'none', fontWeight: 600 }}>Logs →</button>
          </div>
          <div style={{ padding: '12px 20px 20px' }}>
            <div style={{ padding: '12px 14px', background: 'rgba(2,128,144,0.15)', border: '1px solid rgba(0,168,150,0.2)', borderRadius: 10, marginBottom: 14, display: 'flex', gap: 10 }}>
              <TrendingUp size={16} color="#00a896" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <p style={{ fontSize: '0.8rem', fontWeight: 700, color: '#f0f3bd' }}>Surge Prediction Active</p>
                <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', marginTop: 2, lineHeight: 1.5 }}>System predicts +15% ER influx in next 2 hours based on city data.</p>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {data.recentAdmissions.map(adm => (
                <div key={adm.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', background: 'rgba(5,102,141,0.2)', borderRadius: 10, border: '1px solid rgba(0,168,150,0.1)' }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: adm.status === 'Critical' ? '#ef4444' : '#10b981', boxShadow: `0 0 6px ${adm.status === 'Critical' ? '#ef4444' : '#10b981'}`, flexShrink: 0 }} />
                    <div>
                      <p style={{ fontWeight: 600, fontSize: '0.875rem', color: '#f1f5f9' }}>{adm.patient}</p>
                      <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>{adm.department}</p>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className={`badge badge-${adm.status === 'Critical' ? 'red' : 'green'}`}>{adm.status}</span>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginTop: 4 }}>{adm.time}</p>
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
