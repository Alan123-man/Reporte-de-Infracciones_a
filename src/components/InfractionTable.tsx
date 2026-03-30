import React from 'react';
import { Infraction } from '@/src/types';
import { formatCurrency } from '@/src/lib/utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface InfractionTableProps {
  data: Infraction[];
}

export function InfractionTable({ data }: InfractionTableProps) {
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 8;
  
  const totalPages = Math.ceil(data.length / itemsPerPage);
  const paginatedData = data.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="glass rounded-[2rem] overflow-hidden">
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5">
              <th className="px-8 py-5 text-[9px] font-bold text-text-muted uppercase tracking-[0.2em]">INF</th>
              <th className="px-8 py-5 text-[9px] font-bold text-text-muted uppercase tracking-[0.2em]">Tipo</th>
              <th className="px-8 py-5 text-[9px] font-bold text-text-muted uppercase tracking-[0.2em]">Gravedad</th>
              <th className="px-8 py-5 text-[9px] font-bold text-text-muted uppercase tracking-[0.2em]">Fecha</th>
              <th className="px-8 py-5 text-[9px] font-bold text-text-muted uppercase tracking-[0.2em]">Vehículo</th>
              <th className="px-8 py-5 text-[9px] font-bold text-text-muted uppercase tracking-[0.2em]">Estado</th>
              <th className="px-8 py-5 text-[9px] font-bold text-text-muted uppercase tracking-[0.2em] text-right">Abono</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {paginatedData.map((inf, idx) => (
              <tr key={idx} className="hover:bg-white/[0.02] transition-colors group">
                <td className="px-8 py-4 text-[11px] font-medium text-white/90">{inf.INF}</td>
                <td className="px-8 py-4 text-[11px] text-text-muted max-w-[200px] truncate group-hover:text-white transition-colors">{inf['TIPO DE INFRACCION']}</td>
                <td className="px-8 py-4">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                    inf.GRAVEDAD === 'MUY GRAVE' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                    inf.GRAVEDAD === 'GRAVE' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                    'bg-accent/10 text-accent border border-accent/20'
                  }`}>
                    {inf.GRAVEDAD}
                  </span>
                </td>
                <td className="px-8 py-4 text-[11px] text-text-muted">
                  {inf.DIA_EMISION} {inf.MES_EMISION}, {inf.AÑO_EMISION}
                </td>
                <td className="px-8 py-4 text-[11px] text-text-muted">{inf['TIP.VEH']}</td>
                <td className="px-8 py-4">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                    inf.ESTADO === 'CANCELADO' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                    'bg-white/5 text-text-muted border border-white/10'
                  }`}>
                    {inf.ESTADO}
                  </span>
                </td>
                <td className="px-8 py-4 text-[11px] font-bold text-accent text-right">
                  {formatCurrency(inf.ABONO)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-8 py-4 bg-white/[0.02] border-t border-white/5 flex items-center justify-between">
          <p className="text-[10px] uppercase tracking-widest text-text-muted">
            Página <span className="text-white">{currentPage}</span> de <span className="text-white">{totalPages}</span>
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 text-text-muted hover:text-white bg-white/5 rounded-xl disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 text-text-muted hover:text-white bg-white/5 rounded-xl disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
