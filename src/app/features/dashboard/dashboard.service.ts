import { Injectable } from '@angular/core';
import { CaseStats, MonthlyCases, ClientGrowth } from './dashboard.model';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  getCaseStats(): CaseStats {
    return { open: 8, pending: 5, closed: 11 };
  }

  getMonthlyCases(): MonthlyCases[] {
    return [
      { month: 'May', count: 6 },
      { month: 'Jun', count: 8 },
      { month: 'Jul', count: 10 },
      { month: 'Aug', count: 5 },
    ];
  }

  getClientGrowth(): ClientGrowth[] {
    return [
      { month: 'May', total: 10 },
      { month: 'Jun', total: 14 },
      { month: 'Jul', total: 20 },
      { month: 'Aug', total: 25 },
    ];
  }
}
