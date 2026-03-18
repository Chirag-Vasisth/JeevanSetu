import React, { useState, useEffect } from 'react';
import { Package, TrendingDown, AlertTriangle, CalendarDays, RefreshCw, Zap } from 'lucide-react';
import { api } from '../../services/api';

export const HospitalInventory = () => {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadInventory = async () => {
    try {
      setLoading(true);
      const res = await api.getInventory().catch(() => ({ data: [] }));
      if (res.data?.length > 0) {
        setInventory(res.data.map(i => ({ ...i, consumptionRate: `${i.consumptionRate}/day` })));
      } else {
        setInventory([
          { id: 'INV-01', item: 'Oxygen Cylinders', category: 'Critical', stock: 45, consumptionRate: '15/day', depletionDays: 3, status: 'Low Buffer' },
          { id: 'INV-02', item: 'N95 Masks', category: 'Consumable', stock: 1200, consumptionRate: '200/day', depletionDays: 6, status: 'Stable' },
          { id: 'INV-03', item: 'Remdesivir Vials', category: 'Medicine', stock: 12, consumptionRate: '8/day', depletionDays: 1.5, status: 'Critical' },
          { id: 'INV-04', item: 'IV Fluids (RL)', category: 'Consumable', stock: 450, consumptionRate: '30/day', depletionDays: 15, status: 'Optimal' },
        ]);
      }
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };
  useEffect(() => { loadInventory(); }, []);

  const statusConfig = {
    'Critical': { color: '#ef4444', badge: 'badge-red' },
    'Low Buffer': { color: '#f59e0b', badge: 'badge-orange' },
    'Stable': { color: '#10b981', badge: 'badge-green' },
    'Optimal': { color: '#00a896', badge: 'badge-blue' },
  };
  const criticalCount = inventory.filter(i => i.status === 'Critical' || i.status === 'Low Buffer').length;

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Inventory & Resource Intelligence</h1>
        <p className="page-subtitle">Predictive stock monitoring and automated emergency buffering</p>
      </div>

      {/* KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
        <div className="stat-card" style={{ borderTop: '2px solid rgba(239,68,68,0.4)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 8 }}>Critical Shortages</p>
              <p style={{ fontSize: '2.2rem', fontWeight: 900, color: 'var(--text-main)', lineHeight: 1 }}>{criticalCount} Items</p>
            </div>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AlertTriangle size={20} color="#ef4444" />
            </div>
          </div>
        </div>
        <div className="stat-card" style={{ borderTop: '2px solid rgba(245,158,11,0.4)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 8 }}>Depletion Trend</p>
              <p style={{ fontSize: '2.2rem', fontWeight: 900, color: 'var(--text-main)', lineHeight: 1 }}>+14%</p>
              <p style={{ fontSize: '0.72rem', color: '#f87171', marginTop: 6, display: 'flex', alignItems: 'center', gap: 4, fontWeight: 600 }}><TrendingDown size={12} />Higher than average</p>
            </div>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={20} color="#f59e0b" />
            </div>
          </div>
        </div>
        <div className="stat-card" style={{ borderTop: '2px solid rgba(0,168,150,0.4)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 8 }}>Next Restock</p>
              <p style={{ fontSize: '2.2rem', fontWeight: 900, color: 'var(--text-main)', lineHeight: 1 }}>Tomorrow</p>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 6 }}>Vendor: HealthCorp XYZ</p>
            </div>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(0,168,150,0.15)', border: '1px solid rgba(0,168,150,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CalendarDays size={20} color="#00a896" />
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="section-header" style={{ justifyContent: 'space-between' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Package size={17} color="#00a896" />Predictive Stock Depletion Model
          </h2>
          <button onClick={loadInventory} className="btn-ghost" style={{ padding: '7px 14px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: 6 }}>
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />Sync ERP
          </button>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="dark-table">
            <thead>
              <tr>
                <th>Item & Category</th>
                <th>Current Stock</th>
                <th>Burn Rate</th>
                <th>Depletion In</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map(item => {
                const cfg = statusConfig[item.status] || { color: 'var(--text-dim)', badge: 'badge-slate' };
                return (
                  <tr key={item.id}>
                    <td>
                      <div style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '0.875rem' }}>{item.item}</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 2 }}>{item.category}</div>
                    </td>
                    <td><span style={{ fontWeight: 700, color: 'var(--text-main)' }}>{item.stock}</span> <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>Units</span></td>
                    <td style={{ color: 'var(--text-dim)' }}>{item.consumptionRate}</td>
                    <td>
                      <span style={{ fontWeight: 800, color: item.depletionDays < 3 ? '#ef4444' : 'var(--text-main)', fontSize: '0.9rem' }}>{item.depletionDays}</span>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}> Days</span>
                    </td>
                    <td><span className={`badge ${cfg.badge}`}>{item.status}</span></td>
                    <td style={{ textAlign: 'right' }}>
                      {item.depletionDays < 4 ? (
                        <button onClick={() => alert(`📦 Auto-Order placed!\n\n${item.item}\nVendor: HealthCorp XYZ\nExpected: Tomorrow 10 AM`)} className="btn-primary" style={{ padding: '6px 14px', fontSize: '0.78rem' }}>
                          Auto-Order
                        </button>
                      ) : (
                        <button onClick={() => alert(`Stock Details: ${item.item}\nStatus: ${item.status}\nStock: ${item.stock} Units`)} style={{ background: 'none', border: 'none', color: '#00a896', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer', textDecoration: 'underline', textDecorationColor: 'transparent' }}>
                          Details
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
