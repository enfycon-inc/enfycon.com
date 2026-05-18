"use client";

import React, { useState } from "react";
import { Users, Clock, Filter, Download, Plus, Search } from "lucide-react";
import { motion } from "framer-motion";

export default function BenchResourceTracker() {
  const [resources, setResources] = useState([
    { id: 1, name: "John Doe", role: "Frontend Developer", skills: ["React", "Next.js", "Tailwind"], daysOnBench: 12, status: "Available" },
    { id: 2, name: "Jane Smith", role: "Backend Developer", skills: ["Node.js", "Python", "AWS"], daysOnBench: 45, status: "In Training" },
    { id: 3, name: "Mike Johnson", role: "UI/UX Designer", skills: ["Figma", "Adobe XD", "Prototyping"], daysOnBench: 5, status: "Available" },
  ]);

  return (
    <div style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '0 15px' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ background: '#fff', borderRadius: '40px', padding: '40px', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px -10px rgba(0,0,0,0.05)' }}>
        
        {/* Header Actions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px', marginBottom: '30px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flex: 1, minWidth: '300px' }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Search style={{ position: 'absolute', left: '15px', top: '12px', color: '#94a3b8' }} size={20} />
              <input type="text" placeholder="Search by name, role or skill..." style={{ width: '100%', padding: '12px 20px 12px 45px', borderRadius: '12px', border: '1px solid #cbd5e1', background: '#f8fafc', fontSize: '15px', outline: 'none' }} />
            </div>
            <button style={{ padding: '12px', background: '#f1f5f9', color: '#475569', borderRadius: '12px', border: 'none', cursor: 'pointer' }}><Filter size={20} /></button>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button style={{ padding: '12px 20px', background: '#f1f5f9', color: '#0f172a', borderRadius: '12px', border: 'none', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Download size={18} /> Export
            </button>
            <button style={{ padding: '12px 20px', background: '#4361ee', color: '#fff', borderRadius: '12px', border: 'none', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Plus size={18} /> Add Resource
            </button>
          </div>
        </div>

        {/* Dashboard Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          <div style={{ padding: '25px', background: '#eff6ff', borderRadius: '20px', border: '1px solid #bfdbfe' }}>
            <h4 style={{ color: '#1e40af', fontSize: '14px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '10px' }}>Total on Bench</h4>
            <div style={{ fontSize: '36px', fontWeight: 900, color: '#1d4ed8' }}>{resources.length}</div>
          </div>
          <div style={{ padding: '25px', background: '#fef2f2', borderRadius: '20px', border: '1px solid #fecaca' }}>
            <h4 style={{ color: '#991b1b', fontSize: '14px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '10px' }}>Critical Aging (&gt;30 Days)</h4>
            <div style={{ fontSize: '36px', fontWeight: 900, color: '#b91c1c' }}>1</div>
          </div>
        </div>

        {/* Resource Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#f8fafc', color: '#64748b', fontSize: '14px', textTransform: 'uppercase' }}>
                <th style={{ padding: '15px 20px', borderBottom: '2px solid #e2e8f0', borderTopLeftRadius: '12px' }}>Resource Name</th>
                <th style={{ padding: '15px 20px', borderBottom: '2px solid #e2e8f0' }}>Role & Skills</th>
                <th style={{ padding: '15px 20px', borderBottom: '2px solid #e2e8f0' }}>Days on Bench</th>
                <th style={{ padding: '15px 20px', borderBottom: '2px solid #e2e8f0', borderTopRightRadius: '12px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {resources.map((res) => (
                <tr key={res.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '20px', fontWeight: 700, color: '#0f172a' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ width: '40px', height: '40px', background: '#e2e8f0', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', fontWeight: 800 }}>
                        {res.name.charAt(0)}
                      </div>
                      {res.name}
                    </div>
                  </td>
                  <td style={{ padding: '20px' }}>
                    <div style={{ fontWeight: 600, color: '#334155', marginBottom: '5px' }}>{res.role}</div>
                    <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                      {res.skills.map(s => <span key={s} style={{ fontSize: '12px', background: '#f1f5f9', color: '#475569', padding: '2px 8px', borderRadius: '6px', fontWeight: 600 }}>{s}</span>)}
                    </div>
                  </td>
                  <td style={{ padding: '20px' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '6px 12px', borderRadius: '10px', background: res.daysOnBench > 30 ? '#fef2f2' : '#f0fdf4', color: res.daysOnBench > 30 ? '#ef4444' : '#10b981', fontWeight: 800, fontSize: '14px' }}>
                      <Clock size={16} /> {res.daysOnBench} Days
                    </div>
                  </td>
                  <td style={{ padding: '20px' }}>
                    <span style={{ fontSize: '14px', fontWeight: 700, color: res.status === 'Available' ? '#10b981' : '#f59e0b' }}>• {res.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </motion.div>
    </div>
  );
}
