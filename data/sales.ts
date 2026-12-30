export type SalesMonth = {
  month: string;
  sales: number;
  orders: number;
  profit: number;
};

export type CategorySales = {
  name: string;
  sales: number;
  share: number;
};

export type YearSales = {
  year: number;
  totalSales: number;
  totalOrders: number;
  totalProfit: number;
  averageOrderValue: number;
  growth: number;
  monthly: SalesMonth[];
  categories: CategorySales[];
};

export const salesByYear: Record<number, YearSales> = {
  2024: {
    year: 2024, totalSales: 2846500, totalOrders: 1284, totalProfit: 684320, averageOrderValue: 2216, growth: 18.6,
    monthly: [
      { month: "Jan", sales: 184000, orders: 82, profit: 42100 },
      { month: "Feb", sales: 196500, orders: 89, profit: 46800 },
      { month: "Mar", sales: 213000, orders: 94, profit: 51200 },
      { month: "Apr", sales: 205500, orders: 91, profit: 49300 },
      { month: "May", sales: 228000, orders: 102, profit: 54800 },
      { month: "Jun", sales: 219500, orders: 98, profit: 52600 },
      { month: "Jul", sales: 236000, orders: 108, profit: 57100 },
      { month: "Aug", sales: 241500, orders: 111, profit: 58300 },
      { month: "Sep", sales: 225000, orders: 103, profit: 54100 },
      { month: "Oct", sales: 249000, orders: 116, profit: 60200 },
      { month: "Nov", sales: 298000, orders: 137, profit: 71900 },
      { month: "Dec", sales: 350500, orders: 153, profit: 86120 }
    ],
    categories: [
      { name: "Technology", sales: 1128000, share: 39.6 },
      { name: "Furniture", sales: 854000, share: 30.0 },
      { name: "Office supplies", sales: 864500, share: 30.4 }
    ]
  },
  2023: {
    year: 2023, totalSales: 2400000, totalOrders: 1098, totalProfit: 557800, averageOrderValue: 2186, growth: 12.4,
    monthly: [
      { month: "Jan", sales: 158000, orders: 75, profit: 36100 },
      { month: "Feb", sales: 164000, orders: 77, profit: 38200 },
      { month: "Mar", sales: 176500, orders: 81, profit: 40900 },
      { month: "Apr", sales: 181000, orders: 83, profit: 42100 },
      { month: "May", sales: 188000, orders: 86, profit: 43800 },
      { month: "Jun", sales: 192500, orders: 88, profit: 44700 },
      { month: "Jul", sales: 201000, orders: 92, profit: 46900 },
      { month: "Aug", sales: 207500, orders: 95, profit: 48300 },
      { month: "Sep", sales: 198000, orders: 91, profit: 46100 },
      { month: "Oct", sales: 211000, orders: 98, profit: 49100 },
      { month: "Nov", sales: 246500, orders: 111, profit: 57600 },
      { month: "Dec", sales: 276000, orders: 121, profit: 64000 }
    ],
    categories: [
      { name: "Technology", sales: 936000, share: 39.0 },
      { name: "Furniture", sales: 720000, share: 30.0 },
      { name: "Office supplies", sales: 744000, share: 31.0 }
    ]
  },
  2022: {
    year: 2022, totalSales: 2135000, totalOrders: 987, totalProfit: 486200, averageOrderValue: 2163, growth: 8.2,
    monthly: [
      { month: "Jan", sales: 139000, orders: 66, profit: 32100 },
      { month: "Feb", sales: 143500, orders: 68, profit: 33200 },
      { month: "Mar", sales: 151000, orders: 70, profit: 34900 },
      { month: "Apr", sales: 158500, orders: 73, profit: 36600 },
      { month: "May", sales: 164000, orders: 76, profit: 37900 },
      { month: "Jun", sales: 169500, orders: 78, profit: 39200 },
      { month: "Jul", sales: 174000, orders: 80, profit: 40300 },
      { month: "Aug", sales: 181500, orders: 84, profit: 42000 },
      { month: "Sep", sales: 175000, orders: 81, profit: 40600 },
      { month: "Oct", sales: 188000, orders: 87, profit: 43600 },
      { month: "Nov", sales: 211000, orders: 98, profit: 48900 },
      { month: "Dec", sales: 279000, orders: 126, profit: 57100 }
    ],
    categories: [
      { name: "Technology", sales: 811300, share: 38.0 },
      { name: "Furniture", sales: 662850, share: 31.0 },
      { name: "Office supplies", sales: 660850, share: 31.0 }
    ]
  }
};