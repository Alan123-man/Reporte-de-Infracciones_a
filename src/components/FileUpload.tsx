import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import * as XLSX from 'xlsx';
import Papa from 'papaparse';
import { Upload, FileType } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Infraction } from '@/src/types';
import { motion } from 'motion/react';

interface FileUploadProps {
  onDataLoaded: (data: Infraction[]) => void;
  isLoading: boolean;
}

export function FileUpload({ onDataLoaded, isLoading }: FileUploadProps) {
  const processFile = useCallback((file: File) => {
    const reader = new FileReader();
    const extension = file.name.split('.').pop()?.toLowerCase();

    reader.onload = (e) => {
      const data = e.target?.result;
      if (!data) return;

      if (extension === 'csv') {
        Papa.parse(data as string, {
          header: true,
          dynamicTyping: true,
          skipEmptyLines: true,
          complete: (results) => {
            onDataLoaded(results.data as Infraction[]);
          },
        });
      } else {
        const workbook = XLSX.read(data, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const json = XLSX.utils.sheet_to_json(worksheet);
        onDataLoaded(json as Infraction[]);
      }
    };

    if (extension === 'csv') {
      reader.readAsText(file);
    } else {
      reader.readAsBinaryString(file);
    }
  }, [onDataLoaded]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      processFile(acceptedFiles[0]);
    }
  }, [processFile]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls'],
      'text/csv': ['.csv'],
    },
    multiple: false,
    disabled: isLoading,
  } as any);

  return (
    <motion.div
      {...getRootProps()}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      className={cn(
        "glass relative group cursor-pointer overflow-hidden rounded-[2.5rem] p-16 flex flex-col items-center justify-center gap-6 text-center transition-all duration-500",
        isDragActive ? "border-accent bg-accent/5" : "border-white/5 hover:border-accent/30",
        isLoading && "opacity-50 cursor-not-allowed"
      )}
    >
      <input {...getInputProps()} />
      
      <div className="relative">
        <div className="absolute -inset-8 bg-accent/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <div className="relative bg-white/5 p-6 rounded-[2rem] border border-white/10 group-hover:border-accent/50 group-hover:scale-110 transition-all duration-500">
          <Upload className="w-10 h-10 text-accent" />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-2xl font-bold text-white tracking-tight">
          {isDragActive ? "SUELTA EL ARCHIVO" : "SISTEMA DE CARGA"}
        </h3>
        <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted max-w-xs mx-auto leading-relaxed">
          ARRASTRA TU DATASET (EXCEL/CSV) O HAZ CLIC PARA EXPLORAR EL SISTEMA
        </p>
      </div>

      <div className="flex items-center gap-8 mt-4">
        <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.2em] text-accent/60">
          <FileType className="w-4 h-4" />
          <span>XLSX / CSV / XLS</span>
        </div>
      </div>

      {isLoading && (
        <div className="absolute inset-0 bg-bg/80 backdrop-blur-md flex items-center justify-center z-50">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-2 border-accent border-t-transparent rounded-full animate-spin" />
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-accent animate-pulse">PROCESANDO NÚCLEO...</span>
          </div>
        </div>
      )}
    </motion.div>
  );
}
