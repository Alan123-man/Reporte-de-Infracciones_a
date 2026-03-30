import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, FileSpreadsheet, Download, RefreshCcw, 
  Settings, Users, Bell, Search, Menu, LogOut, ShieldCheck
} from 'lucide-react';
import { FileUpload } from './components/FileUpload';
import { StatsCards } from './components/StatsCards';
import { DashboardCharts } from './components/DashboardCharts';
import { Filters } from './components/Filters';
import { InfractionTable } from './components/InfractionTable';
import { Infraction } from './types';

export default function App() {
  const [data, setData] = React.useState<Infraction[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [filters, setFilters] = React.useState({
    type: '',
    gravity: '',
    status: '',
    vehicle: '',
    search: ''
  });

  const handleDataLoaded = (newData: Infraction[]) => {
    setIsLoading(true);
    setTimeout(() => {
      setData(newData);
      setIsLoading(false);
    }, 1200);
  };

  const filteredData = React.useMemo(() => {
    return data.filter(inf => {
      const matchesType = !filters.type || inf['TIPO DE INFRACCION'] === filters.type;
      const matchesGravity = !filters.gravity || inf.GRAVEDAD === filters.gravity;
      const matchesStatus = !filters.status || inf.ESTADO === filters.status;
      const matchesVehicle = !filters.vehicle || inf['TIP.VEH'] === filters.vehicle;
      const matchesSearch = !filters.search || 
        inf['DESCRIPCION DE LA FALTA']?.toLowerCase().includes(filters.search.toLowerCase()) ||
        inf.INF?.toString().includes(filters.search);
      
      return matchesType && matchesGravity && matchesStatus && matchesVehicle && matchesSearch;
    });
  }, [data, filters]);

  const stats = React.useMemo(() => {
    if (filteredData.length === 0) return {
      total: 0,
      totalAbono: 0,
      mostCommonType: '',
      mostCommonGravity: ''
    };

    const totalAbono = filteredData.reduce((sum, inf) => sum + (Number(inf.ABONO) || 0), 0);
    const typeCounts: Record<string, number> = {};
    const gravityCounts: Record<string, number> = {};
    
    filteredData.forEach(inf => {
      typeCounts[inf['TIPO DE INFRACCION']] = (typeCounts[inf['TIPO DE INFRACCION']] || 0) + 1;
      gravityCounts[inf.GRAVEDAD] = (gravityCounts[inf.GRAVEDAD] || 0) + 1;
    });

    const mostCommonType = Object.entries(typeCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || '';
    const mostCommonGravity = Object.entries(gravityCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || '';

    return { total: filteredData.length, totalAbono, mostCommonType, mostCommonGravity };
  }, [filteredData]);

  const resetData = () => {
    setData([]);
    setFilters({ type: '', gravity: '', status: '', vehicle: '', search: '' });
  };

  return (
    <div className="flex min-h-screen bg-bg text-white overflow-hidden">
      {/* Sidebar */}
      <aside className="w-20 lg:w-64 border-r border-white/5 flex flex-col items-center lg:items-stretch py-8 glass z-50">
        <div className="px-6 mb-12 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center accent-glow">
            <ShieldCheck className="w-6 h-6 text-bg" />
          </div>
          <span className="hidden lg:block text-xl font-black tracking-tighter text-white">INFRADASH</span>
        </div>

        <nav className="flex-1 px-4 space-y-2 w-full">
          {[
            { icon: LayoutDashboard, label: "Dashboard", active: true },
            { icon: FileSpreadsheet, label: "Registros" },
            { icon: Users, label: "Operadores" },
            { icon: Bell, label: "Alertas" },
            { icon: Settings, label: "Configuración" },
          ].map((item, i) => (
            <button 
              key={i}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 group ${
                item.active ? 'bg-accent/10 text-accent border border-accent/20' : 'text-text-muted hover:bg-white/5'
              }`}
            >
              <item.icon className={`w-5 h-5 ${item.active ? 'text-accent' : 'group-hover:text-white'}`} />
              <span className="hidden lg:block text-[11px] uppercase tracking-[0.2em] font-bold">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="px-4 mt-auto w-full">
          <button className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-rose-400/60 hover:text-rose-400 hover:bg-rose-400/5 transition-all">
            <LogOut className="w-5 h-5" />
            <span className="hidden lg:block text-[11px] uppercase tracking-[0.2em] font-bold">Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Background Glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -mr-64 -mt-64 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[100px] -ml-32 -mb-32 pointer-events-none" />

        {/* Top Header */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 glass relative z-40">
          <div className="flex items-center gap-6 flex-1">
            <div className="relative max-w-md w-full hidden md:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input 
                type="text" 
                placeholder="BUSCAR EN EL SISTEMA..." 
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-2.5 pl-12 pr-4 text-[10px] uppercase tracking-widest text-white focus:outline-none focus:ring-1 focus:ring-accent/50 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            {data.length > 0 && (
              <div className="flex items-center gap-3">
                <button 
                  onClick={resetData}
                  className="flex items-center gap-2 px-5 py-2.5 text-[10px] uppercase tracking-widest font-bold text-text-muted hover:text-white bg-white/5 rounded-2xl transition-all border border-white/5"
                >
                  <RefreshCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
                <button className="flex items-center gap-2 px-5 py-2.5 text-[10px] uppercase tracking-widest font-bold bg-accent text-bg hover:bg-accent-hover rounded-2xl shadow-lg shadow-accent/20 transition-all">
                  <Download className="w-3.5 h-3.5" />
                  Reporte
                </button>
              </div>
            )}
            <div className="w-px h-8 bg-white/5 mx-2" />
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-[10px] font-bold text-white uppercase tracking-wider">Alan Laguna</p>
                <p className="text-[8px] text-accent uppercase tracking-[0.2em]">Administrador</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-accent to-accent-hover p-0.5">
                <div className="w-full h-full rounded-full bg-bg flex items-center justify-center overflow-hidden">
                  <img src="https://picsum.photos/seed/admin/100/100" alt="Avatar" className="w-full h-full object-cover opacity-80" />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto custom-scrollbar p-8 relative z-10">
          <AnimatePresence mode="wait">
            {data.length === 0 ? (
              <motion.div
                key="upload"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="max-w-3xl mx-auto mt-12"
              >
                <div className="text-center mb-16 space-y-4">
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-block px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-[9px] uppercase tracking-[0.3em] font-bold text-accent mb-4"
                  >
                    Core Analysis Engine v2.0
                  </motion.div>
                  <h2 className="text-5xl font-black text-white tracking-tighter leading-none">
                    SISTEMA DE <span className="text-accent">INTELIGENCIA</span> VIAL
                  </h2>
                  <p className="text-sm text-text-muted max-w-xl mx-auto leading-relaxed">
                    Procesamiento avanzado de infracciones. Carga tu dataset para iniciar la sincronización de métricas y visualización de patrones de riesgo.
                  </p>
                </div>
                
                <FileUpload onDataLoaded={handleDataLoaded} isLoading={isLoading} />
                
                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    { icon: FileSpreadsheet, title: "DATA SYNC", desc: "Soporte nativo Excel/CSV" },
                    { icon: LayoutDashboard, title: "REAL-TIME", desc: "Métricas en milisegundos" },
                    { icon: ShieldCheck, title: "SECURE", desc: "Cifrado de datos locales" }
                  ].map((feature, i) => (
                    <div key={i} className="glass p-6 rounded-[2rem] text-center group hover:border-accent/30 transition-all duration-500">
                      <div className="bg-white/5 w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/10 transition-colors">
                        <feature.icon className="w-5 h-5 text-accent" />
                      </div>
                      <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-white mb-2">{feature.title}</h4>
                      <p className="text-[9px] text-text-muted leading-relaxed">{feature.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-8 max-w-[1600px] mx-auto"
              >
                <div className="flex items-end justify-between mb-2">
                  <div>
                    <h2 className="text-3xl font-black text-white tracking-tighter">PANEL OPERATIVO</h2>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold">Sincronización Activa</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-widest text-text-muted">Última Actualización</p>
                    <p className="text-xs font-mono text-white">30 MAR 2026 - 22:12:38</p>
                  </div>
                </div>

                <StatsCards 
                  total={stats.total} 
                  totalAbono={stats.totalAbono} 
                  mostCommonType={stats.mostCommonType} 
                  mostCommonGravity={stats.mostCommonGravity} 
                />

                <Filters data={data} filters={filters} setFilters={setFilters} />

                <DashboardCharts data={filteredData} />

                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-accent" />
                      <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-text-muted">Base de Datos de Infracciones</h3>
                    </div>
                    <div className="glass px-4 py-1.5 rounded-full text-[9px] font-bold text-accent uppercase tracking-widest">
                      {filteredData.length} Entradas Filtradas
                    </div>
                  </div>
                  <InfractionTable data={filteredData} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
