import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, AreaChart, Area, Legend 
} from 'recharts';
import { Infraction } from '@/src/types';

const COLORS = ['#e2b17a', '#c49a6c', '#a6835e', '#886c50', '#6a5542', '#4c3e34'];

interface DashboardChartsProps {
  data: Infraction[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass p-4 rounded-2xl border border-white/10 shadow-2xl">
        <p className="text-[10px] uppercase tracking-widest text-text-muted mb-1">{label}</p>
        <p className="text-sm font-bold text-accent">{`${payload[0].value} infracciones`}</p>
      </div>
    );
  }
  return null;
};

export function DashboardCharts({ data }: DashboardChartsProps) {
  const gravityData = React.useMemo(() => {
    const counts: Record<string, number> = {};
    data.forEach(inf => {
      counts[inf.GRAVEDAD] = (counts[inf.GRAVEDAD] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [data]);

  const typeData = React.useMemo(() => {
    const counts: Record<string, number> = {};
    data.forEach(inf => {
      counts[inf['TIPO DE INFRACCION']] = (counts[inf['TIPO DE INFRACCION']] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  }, [data]);

  const timelineData = React.useMemo(() => {
    const counts: Record<string, number> = {};
    data.forEach(inf => {
      const key = `${inf.MES_EMISION} ${inf.AÑO_EMISION}`;
      counts[key] = (counts[key] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [data]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Gravedad Gauge-like Pie Chart */}
      <div className="glass p-6 rounded-[2rem] flex flex-col">
        <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-text-muted mb-8">Distribución de Riesgo</h3>
        <div className="h-[280px] relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={gravityData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={95}
                paddingAngle={8}
                dataKey="value"
                stroke="none"
              >
                {gravityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-3xl font-bold text-white">{data.length}</span>
            <span className="text-[9px] uppercase tracking-widest text-text-muted">Total</span>
          </div>
        </div>
        <div className="mt-auto grid grid-cols-2 gap-2">
          {gravityData.map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
              <span className="text-[10px] text-text-muted truncate">{item.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Top Tipos Bar Chart */}
      <div className="glass p-6 rounded-[2rem] lg:col-span-2">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-text-muted">Análisis de Faltas</h3>
          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-[9px] uppercase tracking-widest text-accent">Live Data</span>
          </div>
        </div>
        <div className="h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={typeData} layout="vertical" margin={{ left: 20, right: 40 }}>
              <XAxis type="number" hide />
              <YAxis 
                dataKey="name" 
                type="category" 
                width={100} 
                axisLine={false} 
                tickLine={false}
                tick={{ fontSize: 10, fill: '#a0a0a5' }}
              />
              <Tooltip cursor={{ fill: 'rgba(255,255,255,0.03)' }} content={<CustomTooltip />} />
              <Bar 
                dataKey="value" 
                fill="url(#barGradient)" 
                radius={[0, 10, 10, 0]} 
                barSize={12}
              >
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#e2b17a" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#e2b17a" stopOpacity={1} />
                  </linearGradient>
                </defs>
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Evolución Area Chart */}
      <div className="glass p-8 rounded-[2.5rem] lg:col-span-3">
        <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-text-muted mb-8">Tendencia Histórica</h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={timelineData}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#e2b17a" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#e2b17a" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false}
                tick={{ fontSize: 10, fill: '#a0a0a5' }}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false}
                tick={{ fontSize: 10, fill: '#a0a0a5' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#e2b17a" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorValue)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
