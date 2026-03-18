import React, { useState, useEffect } from 'react';
import { ShieldAlert, Users, Bed, AlertOctagon, RefreshCw, Layers, Building2, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { api } from '../../services/api';

const StatCard = ({ title, value, desc, icon, color, pulse }) => (
  <div className="stat-card" style={{ borderTop: `2px solid ${color}40` }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 8 }}>{title}</p>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <p style={{ fontSize: '2.2rem', fontWeight: 900, color: 'var(--text-main)', lineHeight: 1, letterSpacing: '-0.02em' }}>{value}</p>
          {pulse && <span style={{ width: 8, height: 8, borderRadius: '50%', background: color, boxShadow: `0 0 8px ${color}`, display: 'inline-block', animation: 'pulse 1.5s infinite' }} />}
        </div>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 6, fontWeight: 500 }}>{desc}</p>
      </div>
      <div style={{ width: 44, height: 44, borderRadius: 12, background: `${color}15`, border: `1px solid ${color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        {React.cloneElement(icon, { size: 20, color })}
      </div>
    </div>
  </div>
);

export const CityDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await api.getCityHeatmap().catch(() => ({
        hospitals: [
          { id: 'h1', name: 'AIIMS Delhi', stressScore: 92, status: 'red' },
          { id: 'h2', name: 'Safdarjung', stressScore: 85, status: 'red' },
          { id: 'h3', name: 'RML Hospital', stressScore: 60, status: 'yellow' },
          { id: 'h4', name: 'Lok Nayak', stressScore: 45, status: 'green' }
        ],
        imbalanceIndex: 42,
        cityTotalBeds: { icu: 450, general: 2100 }
      }));
      setData(response);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchDashboardData(); }, []);

  if (loading || !data) return (
    <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16 }}>
      <div style={{ width: 48, height: 48, border: '3px solid rgba(0,168,150,0.2)', borderTopColor: '#00a896', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Loading city data...</p>
    </div>
  );

  const statusColor = { red: '#ef4444', yellow: '#f59e0b', green: '#10b981' };
  const chartData = data.hospitals.map(h => ({ name: h.name.split(' ')[0], Stress: h.stressScore, status: h.status }));
  const getColor = s => statusColor[s] || 'var(--text-dim)';

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <h1 className="page-title">City Command Center</h1>
          <p className="page-subtitle">Real-time health network overview · Delhi NCR</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.25)', borderRadius: 10 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#10b981', boxShadow: '0 0 8px #10b981', animation: 'pulse 2s infinite', display: 'inline-block' }} />
            <span style={{ fontSize: '0.8rem', color: '#34d399', fontWeight: 600 }}>Live Feed</span>
          </div>
          <button onClick={fetchDashboardData} className="btn-ghost" style={{ padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem' }}>
            <RefreshCw size={14} /> Refresh
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 24 }}>
        <StatCard title="Load Imbalance Index" value={`${data.imbalanceIndex}%`} desc={data.imbalanceIndex > 30 ? '⚠️ High imbalance detected' : '✅ Load balanced'} icon={<Layers />} color="#028090" pulse={data.imbalanceIndex > 30} />
        <StatCard title="Critical Hospitals" value={data.hospitals.filter(h => h.status === 'red').length} desc="Stress score > 85%" icon={<ShieldAlert />} color="#ef4444" pulse />
        <StatCard title="Available ICU Beds" value={data.cityTotalBeds.icu} desc="Across all network hospitals" icon={<Bed />} color="#00a896" />
        <StatCard title="Active Patients" value="8,492" desc="OPD + Admitted city-wide" icon={<Users />} color="#10b981" />
      </div>

      {/* Main grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 20 }}>
        {/* Heatmap */}
        <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="section-header" style={{ justifyContent: 'space-between' }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Building2 size={18} color="#00a896" />
              Hospital Load Heatmap
            </h2>
            <div style={{ display: 'flex', gap: 16 }}>
              {[['red', '#ef4444', 'Critical'], ['yellow', '#f59e0b', 'Elevated'], ['green', '#10b981', 'Normal']].map(([k, c, l]) => (
                <span key={k} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.72rem', color: 'var(--text-dim)', fontWeight: 500 }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: c }} />{l}
                </span>
              ))}
            </div>
          </div>
          <div style={{ position: 'relative', height: 320, background: 'rgba(5,102,141,0.1)', margin: '0 20px 20px', borderRadius: 12, overflow: 'hidden', border: '1px solid rgba(0,168,150,0.1)' }}>
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,168,150,0.06) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 40% 50%, rgba(0,168,150,0.05) 0%, transparent 60%)' }} />
            {data.hospitals.map((h, i) => (
              <div key={h.id} style={{
                position: 'absolute',
                left: `${18 + i * 22}%`, top: `${25 + (i % 2 === 0 ? 10 : 35)}%`,
                transform: 'translate(-50%, -50%)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', zIndex: 10
              }}>
                <div style={{ position: 'relative' }}>
                  <div style={{ width: 16, height: 16, borderRadius: '50%', background: getColor(h.status), boxShadow: `0 0 16px ${getColor(h.status)}`, border: '3px solid rgba(10,15,30,0.8)', zIndex: 10, position: 'relative' }} />
                  {h.status === 'red' && <div style={{ position: 'absolute', inset: -4, borderRadius: '50%', border: `2px solid ${getColor(h.status)}`, opacity: 0.5, animation: 'ping 1.5s cubic-bezier(0,0,0.2,1) infinite' }} />}
                </div>
                <div style={{ marginTop: 8, background: 'rgba(10,15,30,0.9)', border: '1px solid rgba(0,168,150,0.2)', borderRadius: 8, padding: '6px 10px', whiteSpace: 'nowrap' }}>
                  <p style={{ fontWeight: 700, fontSize: '0.75rem', color: '#f1f5f9' }}>{h.name}</p>
                  <p style={{ fontSize: '0.7rem', color: getColor(h.status), fontWeight: 600 }}>Stress: {h.stressScore}%</p>
                </div>
              </div>
            ))}
            <div style={{ position: 'absolute', bottom: 12, right: 12, background: 'rgba(10,15,30,0.8)', border: '1px solid rgba(0,168,150,0.1)', borderRadius: 8, padding: '4px 10px', fontSize: '0.65rem', color: 'var(--text-dim)', fontWeight: 600 }}>
              JEEVANsetu Spatial Intelligence
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="section-header" style={{ justifyContent: 'space-between' }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <AlertOctagon size={18} color="#028090" />
              Stress Breakdown
            </h2>
          </div>
          <div style={{ padding: '12px 20px', height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 16, left: 0, bottom: 0 }}>
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis dataKey="name" type="category" width={70} tick={{ fontSize: 12, fill: 'var(--text-dim)' }} axisLine={false} tickLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(0,168,150,0.04)' }}
                  contentStyle={{ background: 'rgba(10,15,30,0.95)', border: '1px solid rgba(0,168,150,0.2)', borderRadius: 10, color: '#e2e8f0' }}
                />
                <Bar dataKey="Stress" radius={[0, 6, 6, 0]} barSize={22}>
                  {chartData.map((e, i) => <Cell key={i} fill={getColor(e.status)} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(0,168,150,0.1)' }}>
            <button className="btn-primary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: '0.82rem' }}>
              <TrendingUp size={14} /> Run Diversion Simulation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
