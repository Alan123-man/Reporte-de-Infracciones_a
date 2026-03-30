import React from 'react';
import { Search, Filter as FilterIcon, X } from 'lucide-react';
import { Infraction } from '@/src/types';

interface FiltersProps {
  data: Infraction[];
  filters: {
    type: string;
    gravity: string;
    status: string;
    vehicle: string;
    search: string;
  };
  setFilters: React.Dispatch<React.SetStateAction<any>>;
}

export function Filters({ data, filters, setFilters }: FiltersProps) {
  const uniqueTypes = React.useMemo(() => Array.from(new Set(data.map(i => i['TIPO DE INFRACCION']))).sort(), [data]);
  const uniqueGravities = React.useMemo(() => Array.from(new Set(data.map(i => i.GRAVEDAD))).sort(), [data]);
  const uniqueStatus = React.useMemo(() => Array.from(new Set(data.map(i => i.ESTADO))).sort(), [data]);
  const uniqueVehicles = React.useMemo(() => Array.from(new Set(data.map(i => i['TIP.VEH']))).sort(), [data]);

  const clearFilters = () => {
    setFilters({
      type: '',
      gravity: '',
      status: '',
      vehicle: '',
      search: ''
    });
  };

  const hasActiveFilters = Object.values(filters).some(v => v !== '');

  const selectClass = "w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[11px] text-white focus:outline-none focus:ring-1 focus:ring-accent/50 focus:border-accent/50 transition-all appearance-none cursor-pointer";

  return (
    <div className="glass p-6 rounded-[2rem] space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
            <FilterIcon className="w-4 h-4 text-accent" />
          </div>
          <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-text-muted">Panel de Control</h3>
        </div>
        {hasActiveFilters && (
          <button 
            onClick={clearFilters}
            className="text-[10px] uppercase tracking-widest font-bold text-accent hover:text-accent-hover flex items-center gap-2 transition-colors"
          >
            <X className="w-3 h-3" />
            Reset
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-muted" />
          <input
            type="text"
            placeholder="BUSCAR REGISTRO..."
            className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[11px] text-white placeholder:text-text-muted/50 focus:outline-none focus:ring-1 focus:ring-accent/50 focus:border-accent/50 transition-all uppercase tracking-wider"
            value={filters.search}
            onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
          />
        </div>

        {/* Tipo */}
        <div className="relative">
          <select
            className={selectClass}
            value={filters.type}
            onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
          >
            <option value="" className="bg-[#1a1a1e]">TIPO DE INFRACCIÓN</option>
            {uniqueTypes.map(t => <option key={t} value={t} className="bg-[#1a1a1e]">{t}</option>)}
          </select>
        </div>

        {/* Gravedad */}
        <div className="relative">
          <select
            className={selectClass}
            value={filters.gravity}
            onChange={(e) => setFilters(prev => ({ ...prev, gravity: e.target.value }))}
          >
            <option value="" className="bg-[#1a1a1e]">GRAVEDAD</option>
            {uniqueGravities.map(g => <option key={g} value={g} className="bg-[#1a1a1e]">{g}</option>)}
          </select>
        </div>

        {/* Estado */}
        <div className="relative">
          <select
            className={selectClass}
            value={filters.status}
            onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
          >
            <option value="" className="bg-[#1a1a1e]">ESTADO</option>
            {uniqueStatus.map(s => <option key={s} value={s} className="bg-[#1a1a1e]">{s}</option>)}
          </select>
        </div>

        {/* Vehículo */}
        <div className="relative">
          <select
            className={selectClass}
            value={filters.vehicle}
            onChange={(e) => setFilters(prev => ({ ...prev, vehicle: e.target.value }))}
          >
            <option value="" className="bg-[#1a1a1e]">VEHÍCULO</option>
            {uniqueVehicles.map(v => <option key={v} value={v} className="bg-[#1a1a1e]">{v}</option>)}
          </select>
        </div>
      </div>
    </div>
  );
}
