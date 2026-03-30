export interface ProductionSummary {
  totalProduction: number;
  totalDefects: number;
}

export interface OrderSummary {
  totalOrders: number;
  totalRevenue: number;
}

export interface DateWiseProduction {
  date: string;
  count: number;
}

export interface DepartmentProduction {
  department: string;
  count: number;
}

export interface RevenueData {
  date: string;
  revenue: number;
}

export interface RevenueDepartment {
  department: string;
  revenue: number;
}