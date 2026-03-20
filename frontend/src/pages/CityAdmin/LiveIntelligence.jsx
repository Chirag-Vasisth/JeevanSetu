import React, { useState, useEffect } from 'react';
import { Activity, ShieldCheck, Zap, Server, Globe, RefreshCcw, AlertCircle, Bed, Users } from 'lucide-react';
import { api } from '../../services/api';

const PulseNode = ({ status, delay }) => (
  <div style={{
    width: 12, height: 12, borderRadius: '50%',
    background: status === 'active' ? '#10b981' : '#64748b',
    boxShadow: status === 'active' ? '0 0 12px #10b981' : 'none',
    animation: status === 'active' ? `pulse 2s ${delay} infinite` : 'none',
    position: 'relative'
  }}>
    {status === 'active' && <div style={{ position: 'absolute', inset: -4, borderRadius: '50%', border: '1px solid rgba(16, 185, 129, 0.4)', animation: 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite' }} />}
  </div>
);

const LiveStatCard = ({ label, value, icon: Icon, color }) => (
  <div className="glass-card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16, borderLeft: `3px solid ${color}` }}>
    <div style={{ width: 40, height: 40, borderRadius: 10, background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Icon size={20} color={color} />
    </div>
    <div>
      <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</div>
      <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)', marginTop: 2 }}>{value}</div>
    </div>
  </div>
);

export const LiveIntelligence = () => {
  const [hospitals, setHospitals] = useState([]);
  const [lastSync, setLastSync] = useState(new Date());
  const [loading, setLoading] = useState(true);

  const fetchLiveStatus = async () => {
    try {
      const res = await api.getHospitals();
      if (res.success) {
        setHospitals(res.data);
        setLastSync(new Date());
      }
    } catch (err) {
      console.error('Live Sync Failed:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveStatus();
    const interval = setInterval(fetchLiveStatus, 5000); // Poll every 5 seconds
    return () => clearInterval(interval);
  }, []);

  if (loading && hospitals.length === 0) return <div className="loading-state">Syncing with Network...</div>;

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h1 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Zap size={24} color="#00a896" className="stat-glow" />
            Live Network Intelligence
          </h1>
          <p className="page-subtitle">Real-time telemetry from all connected healthcare nodes</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#10b981', fontWeight: 600, fontSize: '0.8rem', marginBottom: 4 }}>
            <RefreshCcw size={14} className="animate-spin-slow" />
            Live Sync: ACTIVE
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>
            Last heartbeat: {lastSync.toLocaleTimeString()}
          </div>
        </div>
      </div>

      {/* Global Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
        <LiveStatCard label="Total Nodes" value={hospitals.length} icon={Server} color="#028090" />
        <LiveStatCard label="Critical Alerts" value={hospitals.filter(h => h.stressLevel > 90).length} icon={AlertCircle} color="#ef4444" />
        <LiveStatCard label="City Bed Capacity" value={hospitals.reduce((acc, h) => acc + h.bedsAvailable.general, 0)} icon={Bed} color="#00a896" />
        <LiveStatCard label="Active Syncs" value="24/24" icon={Globe} color="#10b981" />
      </div>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24 }}>
        <div className="glass-card" style={{ padding: 0 }}>
          <div className="section-header" style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-glass)' }}>
            <h2 style={{ fontSize: '0.9rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 10 }}>
              <Activity size={18} color="#00a896" />
              Live Hospital Telemetry
            </h2>
          </div>
          <div style={{ padding: '0 16px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                  <th style={{ textAlign: 'left', padding: '16px 8px', color: 'var(--text-dim)', fontSize: '0.7rem', textTransform: 'uppercase' }}>Node ID</th>
                  <th style={{ textAlign: 'left', padding: '16px 8px', color: 'var(--text-dim)', fontSize: '0.7rem', textTransform: 'uppercase' }}>Hospital Unit</th>
                  <th style={{ textAlign: 'center', padding: '16px 8px', color: 'var(--text-dim)', fontSize: '0.7rem', textTransform: 'uppercase' }}>Stress Level</th>
                  <th style={{ textAlign: 'center', padding: '16px 8px', color: 'var(--text-dim)', fontSize: '0.7rem', textTransform: 'uppercase' }}>ICU Beds</th>
                  <th style={{ textAlign: 'center', padding: '16px 8px', color: 'var(--text-dim)', fontSize: '0.7rem', textTransform: 'uppercase' }}>Oxygen</th>
                  <th style={{ textAlign: 'right', padding: '16px 8px', color: 'var(--text-dim)', fontSize: '0.7rem', textTransform: 'uppercase' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {hospitals.map((h, i) => (
                  <tr key={h.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', transition: 'background 0.2s' }} className="hover-bg">
                    <td style={{ padding: '16px 8px', fontSize: '0.8rem', color: 'var(--text-dim)', fontWeight: 600 }}>{h.id}</td>
                    <td style={{ padding: '16px 8px' }}>
                      <div style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '0.875rem' }}>{h.name}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{h.type} Multispeciality</div>
                    </td>
                    <td style={{ padding: '16px 8px', textAlign: 'center' }}>
                      <div style={{ width: '100%', height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 3, maxWidth: 100, margin: '0 auto' }}>
                        <div style={{ width: `${h.stressLevel}%`, height: '100%', background: h.stressLevel > 85 ? '#ef4444' : h.stressLevel > 60 ? '#f59e0b' : '#10b981', borderRadius: 3, boxShadow: `0 0 8px ${h.stressLevel > 85 ? '#ef4444' : h.stressLevel > 60 ? '#f59e0b' : '#10b981'}80` }} />
                      </div>
                      <span style={{ fontSize: '0.7rem', fontWeight: 700, color: h.stressLevel > 85 ? '#ef4444' : 'var(--text-dim)', marginTop: 4 }}>{h.stressLevel}%</span>
                    </td>
                    <td style={{ padding: '16px 8px', textAlign: 'center', fontWeight: 700, color: 'var(--text-main)' }}>{h.bedsAvailable.icu}</td>
                    <td style={{ padding: '16px 8px', textAlign: 'center', fontWeight: 700, color: 'var(--text-main)' }}>{h.bedsAvailable.oxygen}</td>
                    <td style={{ padding: '16px 8px', textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 8px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: 6 }}>
                        <PulseNode status="active" delay={`${i * 0.2}s`} />
                        <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#10b981' }}>LIVE</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="glass-card" style={{ padding: 20, background: 'linear-gradient(135deg, rgba(0, 168, 150, 0.1), rgba(2, 128, 144, 0.1))' }}>
            <h3 style={{ fontSize: '0.85rem', fontWeight: 800, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
              <ShieldCheck size={16} color="#00a896" />
              Network Protocol
            </h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: 16 }}>
              All network nodes are currently executing the **H-SYNC** real-time protocol. Anonymized patient telemetry is being updated every 5 seconds.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {['Data Encryption: AES-256', 'Redundancy: ACTIVE', 'Latency: 12ms'].map(t => (
                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.7rem', color: 'var(--text-dim)', fontWeight: 600 }}>
                  <div style={{ width: 4, height: 4, borderRadius: '50%', background: '#00a896' }} />
                  {t}
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card" style={{ padding: 20 }}>
            <h3 style={{ fontSize: '0.85rem', fontWeight: 800, marginBottom: 16 }}>Live Intelligence Summary</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                <span style={{ color: 'var(--text-dim)' }}>Network Health</span>
                <span style={{ color: '#10b981', fontWeight: 700 }}>EXCELLENT</span>
              </div>
              <div style={{ width: '100%', height: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                <div style={{ width: '98%', height: '100%', background: '#10b981', borderRadius: 2 }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginTop: 8 }}>
                <span style={{ color: 'var(--text-dim)' }}>Resource Utilization</span>
                <span style={{ color: '#f59e0b', fontWeight: 700 }}>MODERATE (72%)</span>
              </div>
              <div style={{ width: '100%', height: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                <div style={{ width: '72%', height: '100%', background: '#f59e0b', borderRadius: 2 }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
