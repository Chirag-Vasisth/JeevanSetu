import React from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { Database, TrendingUp, Activity, Download } from 'lucide-react';

const peakHoursData = [
  { hour: '06:00', patients: 15 }, { hour: '08:00', patients: 45 }, { hour: '10:00', patients: 120 },
  { hour: '12:00', patients: 95 }, { hour: '14:00', patients: 85 }, { hour: '16:00', patients: 110 },
  { hour: '18:00', patients: 70 }, { hour: '20:00', patients: 40 }, { hour: '22:00', patients: 25 },
];
const seasonalData = [
  { month: 'Jan', respiratory: 400, dengue: 10, viral: 300 }, { month: 'Feb', respiratory: 350, dengue: 15, viral: 250 },
  { month: 'Mar', respiratory: 200, dengue: 20, viral: 150 }, { month: 'Apr', respiratory: 150, dengue: 50, viral: 200 },
  { month: 'May', respiratory: 100, dengue: 120, viral: 400 }, { month: 'Jun', respiratory: 120, dengue: 250, viral: 450 },
  { month: 'Jul', respiratory: 180, dengue: 500, viral: 600 }, { month: 'Aug', respiratory: 250, dengue: 800, viral: 700 },
  { month: 'Sep', respiratory: 300, dengue: 600, viral: 500 }, { month: 'Oct', respiratory: 450, dengue: 300, viral: 400 },
  { month: 'Nov', respiratory: 600, dengue: 100, viral: 300 }, { month: 'Dec', respiratory: 700, dengue: 40, viral: 250 },
];
const admissionData = [
  { name: 'AIIMS', admitted: 120, discharged: 95 }, { name: 'Safdarjung', admitted: 150, discharged: 140 },
  { name: 'RML', admitted: 80, discharged: 85 }, { name: 'Lok Nayak', admitted: 100, discharged: 70 }
];

const chartTooltipStyle = { background: 'var(--bg-card)', border: '1px solid var(--border-glass)', borderRadius: 10, color: 'var(--text-main)', fontSize: '0.8rem' };

export const CityAnalytics = () => {
  const handleExport = () => alert('📄 Generating Government Report PDF...\n\nIn production, this uses jsPDF or a backend PDF endpoint.');

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="page-title">Policy & Analytics Dashboard</h1>
          <p className="page-subtitle">Macro-level healthcare intelligence for city planning</p>
        </div>
        <button onClick={handleExport} className="btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem' }}>
          <Download size={15} /> Export Report (PDF)
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        {/* Peak Hours */}
        <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="section-header">
            <Activity size={17} color="#00a896" />
            <div>
              <h2>OPD Peak Hours</h2>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 2 }}>Daily average city-wide · Optimizes shift scheduling</p>
            </div>
          </div>
          <div style={{ padding: '16px 20px 20px', height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={peakHoursData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-glass)" />
                <XAxis dataKey="hour" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={chartTooltipStyle} cursor={{ stroke: 'var(--border-glass-hover)', strokeWidth: 1 }} />
                <Line type="monotone" dataKey="patients" stroke="#00a896" strokeWidth={2.5} dot={{ r: 3, fill: '#00a896', strokeWidth: 0 }} activeDot={{ r: 5, fill: '#00a896' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Seasonal Trends */}
        <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="section-header">
            <TrendingUp size={17} color="#10b981" />
            <div>
              <h2>Seasonal Disease Forecast</h2>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', marginTop: 2 }}>Predictive model for inventory & budget planning</p>
            </div>
          </div>
          <div style={{ padding: '16px 20px 20px', height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={seasonalData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-glass)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Legend wrapperStyle={{ fontSize: '11px', color: 'var(--text-dim)', paddingTop: 8 }} />
                <Line type="monotone" dataKey="respiratory" name="Respiratory" stroke="var(--text-dim)" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="dengue" name="Dengue/Malaria" stroke="#f59e0b" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="viral" name="Viral" stroke="#10b981" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Admission vs Discharge full width */}
      <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="section-header">
          <Database size={17} color="#028090" />
          <div>
            <h2>Admission vs Discharge Efficiency</h2>
            <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', marginTop: 2 }}>Identifies bottlenecks where discharge congestion reduces bed availability</p>
          </div>
        </div>
        <div style={{ padding: '16px 24px 24px', height: 280 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={admissionData} barGap={8} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-glass)" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'var(--text-dim)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={chartTooltipStyle} cursor={{ fill: 'var(--grid-color)' }} />
              <Legend wrapperStyle={{ fontSize: '11px', color: 'var(--text-dim)', paddingTop: 8 }} />
              <Bar dataKey="admitted" name="Total Admitted" fill="#00a896" radius={[6, 6, 0, 0]} barSize={36} />
              <Bar dataKey="discharged" name="Total Discharged" fill="#10b981" radius={[6, 6, 0, 0]} barSize={36} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
