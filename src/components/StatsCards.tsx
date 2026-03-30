import React from 'react';
import { TrendingUp, DollarSign, AlertTriangle, FileText } from 'lucide-react';
import { formatCurrency } from '@/src/lib/utils';
import { motion } from 'motion/react';

interface StatsCardsProps {
  total: number;
  totalAbono: number;
  mostCommonType: string;
  mostCommonGravity: string;
}

export function StatsCards({ total, totalAbono, mostCommonType, mostCommonGravity }: StatsCardsProps) {
  const stats = [
    {
      title: "Total Infracciones",
      value: total.toLocaleString(),
      icon: FileText,
      color: "text-accent",
      bg: "bg-accent/10",
    },
    {
      title: "Recaudación Total",
      value: formatCurrency(totalAbono),
      icon: DollarSign,
      color: "text-accent",
      bg: "bg-accent/10",
    },
    {
      title: "Infracción más Común",
      value: mostCommonType || "N/A",
      icon: TrendingUp,
      color: "text-accent",
      bg: "bg-accent/10",
      subValue: "Tipo dominante"
    },
    {
      title: "Gravedad Predominante",
      value: mostCommonGravity || "N/A",
      icon: AlertTriangle,
      color: "text-accent",
      bg: "bg-accent/10",
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <motion.div 
          key={index} 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="glass p-6 rounded-3xl relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full -mr-12 -mt-12 blur-2xl group-hover:bg-accent/10 transition-colors" />
          
          <div className="flex items-start justify-between relative z-10">
            <div className="space-y-1">
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-text-muted">{stat.title}</p>
              <h4 className="text-2xl font-bold text-white truncate max-w-[160px]">{stat.value}</h4>
              {stat.subValue && (
                <p className="text-[10px] text-accent/60 font-medium">{stat.subValue}</p>
              )}
            </div>
            <div className={`${stat.bg} p-3 rounded-2xl border border-accent/20`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
          </div>
          
          <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '60%' }}
              className="h-full bg-accent"
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
