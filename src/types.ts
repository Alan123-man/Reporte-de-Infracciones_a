export interface Infraction {
  INF: string;
  'TIPO DE INFRACCION': string;
  GRAVEDAD: string;
  AÑO_EMISION: number;
  DIA_EMISION: number;
  MES_EMISION: string;
  ABONO: number;
  ESTADO: string;
  'TIP.VEH': string;
  'DESCRIPCION DE LA FALTA': string;
}

export interface DashboardStats {
  totalInfractions: number;
  totalAbono: number;
  mostCommonType: string;
  mostCommonGravity: string;
}
