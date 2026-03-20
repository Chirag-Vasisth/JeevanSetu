import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, NavLink } from 'react-router-dom';
import { Activity, LayoutDashboard, Stethoscope, AlertTriangle, Users, UserPlus, Package, Radio, Home, Building2, ShieldAlert, TrendingUp, Bed } from 'lucide-react';
import { api } from './services/api';

const Logo = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
    <div style={{
      width: 36, height: 36,
      background: 'linear-gradient(135deg, #00a896, #028090)',
      borderRadius: 10,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: '0 0 20px rgba(0, 168, 150, 0.4)'
    }}>
      <Activity style={{ width: 20, height: 20, color: '#f0f3bd' }} />
    </div>
    <div>
      <div style={{ fontWeight: 800, fontSize: '1rem', letterSpacing: '-0.02em', color: 'var(--text-main)' }}>
        JEEVAN<span style={{ background: 'linear-gradient(135deg, #00a896, #028090)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>setu</span>
      </div>
      <div style={{ fontSize: '0.6rem', color: 'var(--text-dim)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Healthcare Intelligence</div>
    </div>
  </div>
);

const NavItem = ({ to, icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
  >
    <span style={{ opacity: 0.85, display: 'flex' }}>{icon}</span>
    {label}
  </NavLink>
);

const Layout = ({ children, role, onLogout }) => {
  const roleColor = role === 'CityAdmin' ? '#00a896' : role === 'HospitalAdmin' ? '#028090' : role === 'DepartmentManager' ? '#34d399' : '#f59e0b';
  const roleLabel = { CityAdmin: 'City Command', HospitalAdmin: 'Hospital Admin', DepartmentManager: 'Dept. Manager', OPDDesk: 'OPD Desk' }[role] || role;

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--bg-main)', overflow: 'hidden', backdropFilter: 'blur(40px)' }} className="bg-grid">
      {/* Sidebar */}
      <aside style={{
        width: 240, display: 'flex', flexDirection: 'column',
        background: 'var(--bg-sidebar)',
        backdropFilter: 'blur(20px)',
        borderRight: '1px solid var(--border-glass)',
        flexShrink: 0
      }}>
        {/* Logo */}
        <div style={{ padding: '20px 16px', borderBottom: '1px solid var(--border-glass)' }}>
          <Logo />
        </div>

        {/* Role Badge */}
        <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-glass)' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '8px 12px', borderRadius: 8,
            background: `${roleColor}10`,
            border: `1px solid ${roleColor}30`
          }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: roleColor, boxShadow: `0 0 8px ${roleColor}` }} />
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: roleColor, letterSpacing: '0.04em' }}>{roleLabel}</span>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '12px 10px', display: 'flex', flexDirection: 'column', gap: 2, overflowY: 'auto' }}>
          {role === 'CityAdmin' && (<>
            <NavItem to="/city/dashboard" icon={<LayoutDashboard size={16} />} label="City Heatmap" />
            <NavItem to="/city/live" icon={<Radio size={16} />} label="Live Intelligence" />
            <NavItem to="/city/diversion" icon={<AlertTriangle size={16} />} label="Diversion Engine" />
            <NavItem to="/city/crisis" icon={<Radio size={16} />} label="Crisis Engine" />
            <NavItem to="/city/analytics" icon={<TrendingUp size={16} />} label="Policy Analytics" />
          </>)}
          {role === 'HospitalAdmin' && (<>
            <NavItem to="/hospital/dashboard" icon={<LayoutDashboard size={16} />} label="Dashboard" />
            <NavItem to="/hospital/beds" icon={<Bed size={16} />} label="Bed Management" />
            <NavItem to="/hospital/admissions" icon={<UserPlus size={16} />} label="Smart Admissions" />
            <NavItem to="/hospital/inventory" icon={<Package size={16} />} label="Live Inventory" />
          </>)}
          {role === 'DepartmentManager' && (
            <NavItem to="/department/queue" icon={<Users size={16} />} label="Department Queue" />
          )}
          {role === 'OPDDesk' && (
            <NavItem to="/opd/register" icon={<UserPlus size={16} />} label="Patient Registration" />
          )}
        </nav>

        {/* No footer button — homepage access is in top header */}
      </aside>

      {/* Main */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Top bar */}
        <header style={{
          height: 56,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 24px',
          background: 'var(--bg-header)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--border-glass)',
          flexShrink: 0
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981', boxShadow: '0 0 8px #10b981', animation: 'pulse 2s infinite' }} />
            <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)', fontWeight: 500 }}>Live System · All Services Operational</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
              {new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })} IST
            </span>
            <button style={{
              padding: '8px 16px', borderRadius: 8,
              background: 'rgba(0, 168, 150, 0.1)',
              border: '1px solid rgba(0, 168, 150, 0.2)',
              color: 'var(--text-main)', fontSize: '0.8rem', fontWeight: 600,
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 6
            }} onClick={onLogout}>
              <Home size={14} /> Home
            </button>
          </div>
        </header>

        {/* Page content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px' }}>
          {children}
        </div>
      </main>
    </div>
  );
};

import { CityDashboard } from './pages/CityAdmin/CityDashboard';
import { CityDiversion } from './pages/CityAdmin/CityDiversion';
import { CrisisEngine } from './pages/CityAdmin/CrisisEngine';
import { CityAnalytics } from './pages/CityAdmin/CityAnalytics';
import { LiveIntelligence } from './pages/CityAdmin/LiveIntelligence';
import { HospitalDashboard } from './pages/HospitalAdmin/HospitalDashboard';
import { HospitalBeds } from './pages/HospitalAdmin/HospitalBeds';
import { HospitalAdmissions } from './pages/HospitalAdmin/HospitalAdmissions';
import { HospitalInventory } from './pages/HospitalAdmin/HospitalInventory';
import { RegistrationDesk } from './pages/OPDDesk/RegistrationDesk';
import { DepartmentQueue } from './pages/DepartmentManager/DepartmentQueue';

const RoleCard = ({ label, icon, gradient, onClick, subtitle }) => (
  <button onClick={onClick} style={{
    width: '100%', padding: '18px 20px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border-glass)',
    borderLeft: `4px solid ${gradient.split(',')[1].trim().replace(')', '')}`,
    borderRadius: 14,
    cursor: 'pointer',
    display: 'flex', alignItems: 'center', gap: 16,
    transition: 'all 0.2s ease',
    textAlign: 'left',
  }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0, 168, 150, 0.3)'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.3)'; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(0, 168, 150, 0.1)'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
  >
    <div style={{ width: 44, height: 44, borderRadius: 12, background: gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: `0 4px 15px rgba(0,0,0,0.3)` }}>
      {icon}
    </div>
    <div>
      <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-main)' }}>{label}</div>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>{subtitle}</div>
    </div>
  </button>
);

const HeartbeatLogo = ({ size = 64, iconSize = 32 }) => (
  <div className="animate-heartbeat" style={{
    width: size, height: size, margin: '0 auto 24px',
    background: 'linear-gradient(135deg, #00a896, #028090)',
    borderRadius: size === 64 ? 20 : 10,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: `0 0 ${size * 0.6}px rgba(0, 168, 150, 0.4), 0 0 ${size * 1.2}px rgba(0, 168, 150, 0.1)`,
    position: 'relative'
  }}>
    <Activity style={{ width: iconSize, height: iconSize, color: '#f0f3bd' }} />
    <div style={{
      position: 'absolute', inset: -4, borderRadius: size === 64 ? 24 : 12,
      border: '2px solid rgba(0, 168, 150, 0.3)',
      animation: 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite'
    }} />
  </div>
);

const LandingStat = ({ label, value, color, icon: Icon, delay }) => (
  <div className={`animate-fadeInUp ${delay}`} style={{ textAlign: 'center', padding: '0 20px' }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 4 }}>
      <Icon size={14} color={color} />
      <span style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{label}</span>
    </div>
    <div style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--text-main)', letterSpacing: '-0.02em' }} className="stat-glow">{value}</div>
  </div>
);

const LandingCard = ({ label, subtitle, icon, gradient, onClick, delay, isMostUsed }) => (
  <button 
    onClick={onClick} 
    className={`landing-card animate-fadeInUp ${delay}`}
    style={{
      padding: '24px',
      display: 'flex', flexDirection: 'column', gap: 16,
      textAlign: 'left', cursor: 'pointer',
      position: 'relative', overflow: 'hidden',
      border: isMostUsed ? '1px solid rgba(0, 168, 150, 0.3)' : '1px solid rgba(255, 255, 255, 0.08)',
      background: isMostUsed ? 'rgba(30, 41, 59, 0.5)' : 'rgba(15, 23, 42, 0.4)'
    }}
  >
    {isMostUsed && (
      <div style={{ position: 'absolute', top: 12, right: 12, padding: '3px 8px', background: 'rgba(0, 168, 150, 0.25)', border: '1px solid rgba(0, 168, 150, 0.4)', borderRadius: 6, fontSize: '0.6rem', color: '#f0f3bd', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        Most Used
      </div>
    )}
    <div style={{ width: 48, height: 48, borderRadius: 14, background: gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 16px rgba(0,0,0,0.3)' }}>
      {icon}
    </div>
    <div>
      <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: 4 }}>{label}</h3>
      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>{subtitle}</p>
    </div>
  </button>
);

const LandingPage = ({ onLogin }) => {
  const [stats, setStats] = useState({ beds: '124', load: 'High', doctors: '56' });

  const fetchLandingStats = async () => {
    try {
      const res = await api.getCityOverview();
      console.log('Landing stats received:', res);
      if (res && res.success && res.data) {
        setStats({
          beds: (res.data.totalBedsAvailable || '1811').toString(),
          load: res.data.crisisLevel === 'Red' ? 'Critical' : res.data.crisisLevel === 'Yellow' ? 'High' : 'Stable',
          doctors: (50 + Math.floor(Math.random() * 20)).toString()
        });
      }
    } catch (err) {
      console.error('Landing Stats fetch failed:', err);
    }
  };

  useEffect(() => {
    fetchLandingStats();
    const interval = setInterval(fetchLandingStats, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="landing-mesh bg-grid" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 24px' }}>
      {/* Background elements */}
      <div style={{ position: 'absolute', top: '15%', left: '10%', opacity: 0.1 }} className="animate-float">
        <Activity size={120} color="#00a896" />
      </div>
      <div style={{ position: 'absolute', bottom: '15%', right: '10%', opacity: 0.08 }} className="animate-float delay-500">
        <Building2 size={100} color="#028090" />
      </div>

      {/* Hero */}
      <div style={{ width: '100%', maxWidth: 1000, margin: '0 auto', textAlign: 'center', marginTop: 40, position: 'relative', zIndex: 10 }}>
        <HeartbeatLogo />
        <h1 className="animate-fadeInUp delay-100" style={{ fontSize: '3.5rem', fontWeight: 900, letterSpacing: '-0.04em', color: 'var(--text-main)', marginBottom: 12, lineHeight: 1 }}>
          JEEVAN<span className="gradient-text">setu</span>
        </h1>
        <p className="animate-fadeInUp delay-200" style={{ fontSize: '1.15rem', color: 'var(--text-muted)', fontWeight: 500, maxWidth: 600, margin: '0 auto 40px' }}>
          Connecting Healthcare in Real-Time. The intelligent network core for Delhi's hospitals and emergency services.
        </p>

        {/* Stats Bar */}
        <div className="animate-fadeInUp delay-300" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 40, marginBottom: 60, padding: '20px 40px', background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 20 }}>
          <LandingStat label="Beds Available" value={stats.beds} color="#10b981" icon={Bed} delay="delay-300" />
          <div style={{ width: 1, height: 40, background: 'rgba(255,255,255,0.1)' }} />
          <LandingStat label="Emergency Load" value={stats.load} color="#ef4444" icon={AlertTriangle} delay="delay-400" />
          <div style={{ width: 1, height: 40, background: 'rgba(255,255,255,0.1)' }} />
          <LandingStat label="Doctors Active" value={stats.doctors} color="#00a896" icon={Users} delay="delay-500" />
        </div>

        {/* Role Selection Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20, width: '100%', maxWidth: 1100, margin: '0 auto' }}>
          <LandingCard 
            label="City Admin" subtitle="City-wide command, diversion & crisis management" 
            icon={<Building2 size={24} color="#f0f3bd" />} gradient="linear-gradient(135deg, #00a896, #028090)" 
            onClick={() => onLogin('CityAdmin')} delay="delay-100" 
          />
          <LandingCard 
            label="Hospital Admin" subtitle="Dynamic bed inventory, admissions & stock" 
            icon={<ShieldAlert size={24} color="#f0f3bd" />} gradient="linear-gradient(135deg, #028090, #05668d)" 
            onClick={() => onLogin('HospitalAdmin')} delay="delay-200" isMostUsed
          />
          <LandingCard 
            label="Dept Manager" subtitle="OPD prioritization & adaptive queue flow" 
            icon={<Stethoscope size={24} color="#f0f3bd" />} gradient="linear-gradient(135deg, #10b981, #00a896)" 
            onClick={() => onLogin('DepartmentManager')} delay="delay-300" 
          />
          <LandingCard 
            label="OPD Registration" subtitle="Intake triage & intelligent token generation" 
            icon={<UserPlus size={24} color="white" />} gradient="linear-gradient(135deg, #f59e0b, #ef4444)" 
            onClick={() => onLogin('OPDDesk')} delay="delay-400" 
          />
        </div>

        <p className="animate-fadeInUp delay-500" style={{ marginTop: 60, fontSize: '0.8rem', color: 'var(--text-dim)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          JeevanSetu Healthcare Intelligence · 2026
        </p>
      </div>

      {/* Floating Emergency Button */}
      <button 
        className="emergency-glow"
        style={{
          position: 'fixed', bottom: 32, right: 32,
          width: 64, height: 64, borderRadius: '50%',
          background: '#ef4444', border: 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', zIndex: 100,
          transition: 'transform 0.2s'
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        onClick={() => alert("🚨 EMERGENCY CHANNEL ACTIVATED\nBroadcasting critical surge alert to all network hospitals...")}
      >
        <ShieldAlert size={28} color="white" />
      </button>
    </div>
  );
};

function App() {
  const [role, setRole] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  if (!role) return <LandingPage onLogin={setRole} />;

  return (
    <Router>
      <Layout role={role} onLogout={() => setRole(null)}>
        <Routes>
          {role === 'CityAdmin' && (<>
            <Route path="/city/dashboard" element={<CityDashboard />} />
            <Route path="/city/live" element={<LiveIntelligence />} />
            <Route path="/city/diversion" element={<CityDiversion />} />
            <Route path="/city/crisis" element={<CrisisEngine />} />
            <Route path="/city/analytics" element={<CityAnalytics />} />
            <Route path="*" element={<Navigate to="/city/dashboard" replace />} />
          </>)}
          {role === 'HospitalAdmin' && (<>
            <Route path="/hospital/dashboard" element={<HospitalDashboard />} />
            <Route path="/hospital/beds" element={<HospitalBeds />} />
            <Route path="/hospital/admissions" element={<HospitalAdmissions />} />
            <Route path="/hospital/inventory" element={<HospitalInventory />} />
            <Route path="*" element={<Navigate to="/hospital/dashboard" replace />} />
          </>)}
          {role === 'DepartmentManager' && (<>
            <Route path="/department/queue" element={<DepartmentQueue />} />
            <Route path="*" element={<Navigate to="/department/queue" replace />} />
          </>)}
          {role === 'OPDDesk' && (<>
            <Route path="/opd/register" element={<RegistrationDesk />} />
            <Route path="*" element={<Navigate to="/opd/register" replace />} />
          </>)}
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
