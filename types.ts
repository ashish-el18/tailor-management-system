
export type Gender = 'Gents' | 'Ladies';

export type OrderStatus = 'Received' | 'Cutting' | 'Stitching' | 'Finishing' | 'Ready' | 'Delivered';

export interface MeasurementField {
  label: string;
  value: string;
  unit: 'inch' | 'cm';
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  address?: string;
  measurements?: Record<string, string>; // itemType -> JSON string of measurements
}

export interface OrderItem {
  id: string;
  type: string; // e.g., "Shirt", "Blouse", "Saree Polishing"
  gender: Gender;
  measurements: Record<string, string>;
  quantity: number;
  pricePerUnit: number;
  notes?: string;
  clothImage?: string; // Base64 string of the cloth photo
  clothColor?: string; // Detected color name
}

export interface Order {
  id: string;
  orderNumber: string; // The short readable code e.g. PAL-1234
  customerId: string;
  customerName: string; 
  customerPhone: string; // Added to facilitate sharing
  items: OrderItem[];
  orderDate: string;
  dueDate: string;
  status: OrderStatus;
  totalAmount: number;
  advancePaid: number;
  discount: number;
}

export interface TailoringContextType {
  customers: Customer[];
  orders: Order[];
  addCustomer: (customer: Omit<Customer, 'id'>) => Customer;
  addOrder: (order: Omit<Order, 'id'>) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  deleteOrder: (orderId: string) => void;
}
