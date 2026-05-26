/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = "cliente" | "chef" | "cajero" | "mesero";

export type FoodCategory = "Entradas" | "Especialidades" | "Bebidas" | "Postres" | "Combos Rápidos";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: FoodCategory;
  image: string;
  prepTime: number; // in minutes
  popular?: boolean;
  spicy?: boolean;
  vegan?: boolean;
}

export type OrderType = "llevar" | "mesa";

export type OrderStatus = "pendiente" | "preparando" | "listo" | "entregado" | "cancelado";

export interface OrderItem {
  menuItemId: string;
  name: string;
  quantity: number;
  price: number;
  notes?: string;
}

export interface Order {
  id: string;
  customerName: string;
  type: OrderType;
  tableNumber?: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
  notes?: string;
  paymentStatus: "pendiente" | "pagado";
  paymentMethod?: "efectivo" | "tarjeta";
  waiterName?: string;
}

export interface Reservation {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  guests: number;
  date: string;
  time: string;
  tableNumber?: string;
  status: "pendiente" | "confirmada" | "cancelada";
  notes?: string;
  createdAt: string;
}

export interface Table {
  number: string;
  capacity: number;
  status: "libre" | "ocupada" | "reservada" | "sucia";
  currentOrderId?: string;
}

export interface DailyStats {
  totalSales: number;
  ordersCount: number;
  reservationsCount: number;
  popularCategory: string;
}
