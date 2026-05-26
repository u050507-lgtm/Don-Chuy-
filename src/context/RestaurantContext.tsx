/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from "react";
import { Order, Reservation, Table, UserRole, OrderStatus, MenuItem } from "../types";

interface RestaurantContextType {
  role: UserRole | null;
  setRole: (role: UserRole | null) => void;
  orders: Order[];
  reservations: Reservation[];
  tables: Table[];
  addOrder: (orderData: Omit<Order, "id" | "createdAt" | "status" | "paymentStatus"> & { status?: OrderStatus }) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  updateOrderPayment: (orderId: string, paymentStatus: "pendiente" | "pagado", method?: "efectivo" | "tarjeta") => void;
  addReservation: (resData: Omit<Reservation, "id" | "createdAt" | "status">) => Reservation;
  updateReservationStatus: (resId: string, status: "pendiente" | "confirmada" | "cancelada", tableNumber?: string) => void;
  updateTableStatus: (tableNumber: string, status: Table["status"], currentOrderId?: string) => void;
  clearAllData: () => void;
}

const RestaurantContext = createContext<RestaurantContextType | undefined>(undefined);

const INITIAL_TABLES: Table[] = [
  { number: "1", capacity: 2, status: "libre" },
  { number: "2", capacity: 4, status: "libre" },
  { number: "3", capacity: 4, status: "ocupada", currentOrderId: "order-2" },
  { number: "4", capacity: 6, status: "reservada" },
  { number: "5", capacity: 2, status: "libre" },
  { number: "6", capacity: 8, status: "libre" },
  { number: "7", capacity: 4, status: "libre" },
  { number: "8", capacity: 2, status: "sucia" },
];

const INITIAL_RESERVATIONS: Reservation[] = [
  {
    id: "res-1",
    customerName: "Sofía Rodríguez",
    phone: "555-123-4567",
    email: "sofia@mail.com",
    guests: 4,
    date: "2026-05-26",
    time: "19:30",
    tableNumber: "4",
    status: "confirmada",
    notes: "Celebración de cumpleaños, preferible mesa con vista.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "res-2",
    customerName: "Carlos Mendoza",
    phone: "555-987-6543",
    email: "carlos.m@mail.com",
    guests: 2,
    date: "2026-05-26",
    time: "21:00",
    status: "pendiente",
    notes: "Alergía a los mariscos.",
    createdAt: new Date().toISOString(),
  },
];

const INITIAL_ORDERS: Order[] = [
  {
    id: "order-1",
    customerName: "Pedro Páramo",
    type: "llevar",
    items: [
      { menuItemId: "e1", name: "Tacos de Ribeye en Costra", quantity: 2, price: 185 },
      { menuItemId: "b2", name: "Agua de Horchata Imperial con Nueces", quantity: 1, price: 65 }
    ],
    total: 435,
    status: "pendiente",
    createdAt: new Date(Date.now() - 1000 * 60 * 12).toISOString(), // 12 mins ago
    notes: "Poner salsa picante aparte.",
    paymentStatus: "pendiente"
  },
  {
    id: "order-2",
    customerName: "Familia Garza (Mesa 3)",
    type: "mesa",
    tableNumber: "3",
    items: [
      { menuItemId: "esp1", name: "Mole Imperial del Patrón", quantity: 2, price: 260 },
      { menuItemId: "b1", name: "Margarita de Mezcal e Hibiscus", quantity: 2, price: 135 },
      { menuItemId: "e2", name: "Guacamole Don Chuy con Chicharrón", quantity: 1, price: 125 }
    ],
    total: 915,
    status: "preparando",
    createdAt: new Date(Date.now() - 1000 * 60 * 25).toISOString(), // 25 mins ago
    notes: "Pecho de pollo bien dorado.",
    paymentStatus: "pendiente",
    waiterName: "Mesero Juan"
  },
  {
    id: "order-3",
    customerName: "Alejandra Ruiz",
    type: "llevar",
    items: [
      { menuItemId: "comb1", name: "Combo Ejecutivo Express", quantity: 1, price: 310 },
      { menuItemId: "p1", name: "Churros de la Alameda con Cajeta", quantity: 1, price: 90 }
    ],
    total: 400,
    status: "listo",
    createdAt: new Date(Date.now() - 1000 * 60 * 40).toISOString(), // 40 mins ago
    paymentStatus: "pendiente"
  },
  // HISTORICOS DEL DÍA (Para analíticas del administrador de dinero)
  {
    id: "order-hist-1",
    customerName: "Luis Miguel",
    type: "mesa",
    tableNumber: "1",
    items: [
      { menuItemId: "esp4", name: "Corte Tomahawk Ahumado", quantity: 1, price: 490 },
      { menuItemId: "b3", name: "Tequila Sunset Don Chuy", quantity: 2, price: 145 },
      { menuItemId: "p2", name: "Flan de Queso con Tequila y Cajeta", quantity: 1, price: 110 }
    ],
    total: 890,
    status: "entregado",
    createdAt: new Date(Date.now() - 1000 * 60 * 180).toISOString(), // 3 hours ago
    paymentStatus: "pagado",
    paymentMethod: "tarjeta"
  },
  {
    id: "order-hist-2",
    customerName: "Elena Poniatowska",
    type: "llevar",
    items: [
      { menuItemId: "esp3", name: "Chiles en Nogada de la Casa", quantity: 1, price: 295 },
      { menuItemId: "b2", name: "Agua de Horchata Imperial con Nueces", quantity: 1, price: 65 }
    ],
    total: 360,
    status: "entregado",
    createdAt: new Date(Date.now() - 1000 * 60 * 240).toISOString(), // 4 hours ago
    paymentStatus: "pagado",
    paymentMethod: "efectivo"
  },
  {
    id: "order-hist-3",
    customerName: "Frida Kahlo",
    type: "mesa",
    tableNumber: "5",
    items: [
      { menuItemId: "e2", name: "Guacamole Don Chuy con Chicharrón", quantity: 1, price: 125 },
      { menuItemId: "esp2", name: "Cochinita Pibil en Hoja de Plátano", quantity: 1, price: 210 },
      { menuItemId: "b1", name: "Margarita de Mezcal e Hibiscus", quantity: 2, price: 135 }
    ],
    total: 605,
    status: "entregado",
    createdAt: new Date(Date.now() - 1000 * 60 * 300).toISOString(), // 5 hours ago
    paymentStatus: "pagado",
    paymentMethod: "tarjeta"
  }
];

export const RestaurantProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRoleState] = useState<UserRole | null>(() => {
    const saved = localStorage.getItem("donchuy_role");
    return saved ? (saved as UserRole) : null;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem("donchuy_orders");
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [reservations, setReservations] = useState<Reservation[]>(() => {
    const saved = localStorage.getItem("donchuy_reservations");
    return saved ? JSON.parse(saved) : INITIAL_RESERVATIONS;
  });

  const [tables, setTables] = useState<Table[]>(() => {
    const saved = localStorage.getItem("donchuy_tables");
    return saved ? JSON.parse(saved) : INITIAL_TABLES;
  });

  const setRole = (newRole: UserRole | null) => {
    setRoleState(newRole);
    if (newRole) {
      localStorage.setItem("donchuy_role", newRole);
    } else {
      localStorage.removeItem("donchuy_role");
    }
  };

  useEffect(() => {
    localStorage.setItem("donchuy_orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("donchuy_reservations", JSON.stringify(reservations));
  }, [reservations]);

  useEffect(() => {
    localStorage.setItem("donchuy_tables", JSON.stringify(tables));
  }, [tables]);

  const addOrder = (orderData: Omit<Order, "id" | "createdAt" | "status" | "paymentStatus"> & { status?: OrderStatus }) => {
    const newOrder: Order = {
      ...orderData,
      id: `order-${Date.now()}`,
      status: orderData.status || "pendiente",
      paymentStatus: "pendiente",
      createdAt: new Date().toISOString(),
    };

    setOrders((prev) => [newOrder, ...prev]);

    // If order is for a table, update table status to occupied
    if (orderData.type === "mesa" && orderData.tableNumber) {
      updateTableStatus(orderData.tableNumber, "ocupada", newOrder.id);
    }

    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id === orderId) {
          const updated = { ...order, status };
          
          // Libera mesa / marca sucia si se entrega
          if (status === "entregado" && order.type === "mesa" && order.tableNumber) {
            updateTableStatus(order.tableNumber, "sucia");
          }
          return updated;
        }
        return order;
      })
    );
  };

  const updateOrderPayment = (orderId: string, paymentStatus: "pendiente" | "pagado", method?: "efectivo" | "tarjeta") => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id === orderId) {
          return {
            ...order,
            paymentStatus,
            paymentMethod: method || order.paymentMethod,
            status: paymentStatus === "pagado" && order.status === "listo" ? "entregado" : order.status
          };
        }
        return order;
      })
    );
  };

  const addReservation = (resData: Omit<Reservation, "id" | "createdAt" | "status">) => {
    const newRes: Reservation = {
      ...resData,
      id: `res-${Date.now()}`,
      status: "pendiente",
      createdAt: new Date().toISOString(),
    };

    setReservations((prev) => [newRes, ...prev]);
    return newRes;
  };

  const updateReservationStatus = (resId: string, status: "pendiente" | "confirmada" | "cancelada", tableNumber?: string) => {
    setReservations((prev) =>
      prev.map((r) => {
        if (r.id === resId) {
          const updated = { ...r, status, tableNumber: tableNumber || r.tableNumber };
          
          // Reservar la mesa físicamente si se confirma
          if (status === "confirmada" && updated.tableNumber) {
            updateTableStatus(updated.tableNumber, "reservada");
          }
          return updated;
        }
        return r;
      })
    );
  };

  const updateTableStatus = (tableNumber: string, status: Table["status"], currentOrderId?: string) => {
    setTables((prev) =>
      prev.map((t) =>
        t.number === tableNumber
          ? { ...t, status, currentOrderId: currentOrderId !== undefined ? currentOrderId : t.currentOrderId }
          : t
      )
    );
  };

  const clearAllData = () => {
    setOrders(INITIAL_ORDERS);
    setReservations(INITIAL_RESERVATIONS);
    setTables(INITIAL_TABLES);
    localStorage.removeItem("donchuy_orders");
    localStorage.removeItem("donchuy_reservations");
    localStorage.removeItem("donchuy_tables");
  };

  return (
    <RestaurantContext.Provider
      value={{
        role,
        setRole,
        orders,
        reservations,
        tables,
        addOrder,
        updateOrderStatus,
        updateOrderPayment,
        addReservation,
        updateReservationStatus,
        updateTableStatus,
        clearAllData,
      }}
    >
      {children}
    </RestaurantContext.Provider>
  );
};

export const useRestaurant = () => {
  const context = useContext(RestaurantContext);
  if (!context) {
    throw new Error("useRestaurant must be used within a RestaurantProvider");
  }
  return context;
};
