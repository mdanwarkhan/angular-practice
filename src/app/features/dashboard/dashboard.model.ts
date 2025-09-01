export interface CaseStats {
  open: number;
  pending: number;
  closed: number;
}

export interface MonthlyCases {
  month: string;
  count: number;
}

export interface ClientGrowth {
  month: string;
  total: number;
}
