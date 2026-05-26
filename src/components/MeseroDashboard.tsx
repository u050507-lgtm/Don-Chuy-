/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useRestaurant } from "../context/RestaurantContext";
import { MENU_ITEMS } from "../data/menu";
import { MenuItem, OrderItem, FoodCategory, Table } from "../types";
import { 
  Users, Layers, ClipboardList, Plus, Minus, Check, Clock, 
  MapPin, LogOut, Coffee, Utensils, HelpCircle, Trash2, ShieldAlert 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const MeseroDashboard: React.FC = () => {
  const { 
    tables, 
    orders, 
    addOrder, 
    updateTableStatus, 
    setRole 
  } = useRestaurant();

  // Navigation tabs
  const [activeTab, setActiveTab] = useState<"mesas" | "comanda">("mesas");

  // Selection states
  const [selectedTable, setSelectedTable] = useState<Table | null>(tables[0] || null);
  const [comandaCart, setComandaCart] = useState<OrderItem[]>([]);
  const [comandaTable, setComandaTable] = useState<string>("");
  const [comandaCustomer, setComandaCustomer] = useState("");
  const [comandaNotes, setComandaNotes] = useState("");
  
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory | "Todos">("Todos");
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Cart operations
  const addToComanda = (item: MenuItem) => {
    setComandaCart((prev) => {
      const existing = prev.find((i) => i.menuItemId === item.id);
      if (existing) {
        return prev.map((i) =>
          i.menuItemId === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { menuItemId: item.id, name: item.name, quantity: 1, price: item.price }];
    });
  };

  const removeFromComanda = (itemId: string) => {
    setComandaCart((prev) => prev.filter((i) => i.menuItemId !== itemId));
  };

  const updateQuantity = (itemId: string, qty: number) => {
    if (qty <= 0) {
      removeFromComanda(itemId);
      return;
    }
    setComandaCart((prev) =>
      prev.map((i) => (i.menuItemId === itemId ? { ...i, quantity: qty } : i))
    );
  };

  const currentTotal = comandaCart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Submit table order
  const handleSendToKitchen = (e: React.FormEvent) => {
    e.preventDefault();
    if (comandaCart.length === 0) return;
    if (!comandaTable) return;
    if (!comandaCustomer.trim()) return;

    // Send order
    addOrder({
      customerName: `${comandaCustomer} (Mesa ${comandaTable})`,
      type: "mesa",
      tableNumber: comandaTable,
      items: comandaCart,
      total: currentTotal,
      notes: comandaNotes,
      waiterName: "Mesero de Guardia"
    });

    setComandaCart([]);
    setComandaTable("");
    setComandaCustomer("");
    setComandaNotes("");
    
    setSuccessMsg(`¡Comanda enviada a la Cocina para la Mesa ${comandaTable}!`);
    setTimeout(() => {
      setSuccessMsg(null);
      setActiveTab("mesas");
    }, 1500);
  };

  // Quick Table cleaner
  const handleCleanTable = (tblNum: string) => {
    updateTableStatus(tblNum, "libre");
    if (selectedTable?.number === tblNum) {
      setSelectedTable((prev) => prev ? { ...prev, status: "libre" } : null);
    }
  };

  // Quick Table occupier
  const handleOccupyTable = (tblNum: string) => {
    updateTableStatus(tblNum, "ocupada");
    if (selectedTable?.number === tblNum) {
      setSelectedTable((prev) => prev ? { ...prev, status: "ocupada" } : null);
    }
  };

  // Find active orders belonging to a table
  const getTableActiveOrder = (tNum: string) => {
    return orders.find(
      (o) => o.tableNumber === tNum && o.status !== "entregado" && o.status !== "cancelado"
    );
  };

  return (
    <div className="min-h-screen bg-[#f7f5f8] text-zinc-800 flex flex-col font-sans select-none">
      {/* Soft Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-purple-100 py-3 px-4 md:px-8 flex items-center justify-between sticky top-0 z-30 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="bg-[#f3e5f5] border border-[#e1bee7] p-2.5 rounded-2xl shadow-sm">
            <Users className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-semibold bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full font-mono uppercase tracking-wide">
                Terminal de Meseros
              </span>
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <h1 className="text-lg font-serif font-black tracking-tight text-zinc-900">
              Servicio Don <span className="text-purple-600">Chuy</span>
            </h1>
          </div>
        </div>

        {/* Tab Navigator */}
        <div className="flex items-center gap-3">
          <div className="flex bg-[#f3edf2] p-1 rounded-2xl border border-[#ebdbe2]">
            <button
              onClick={() => setActiveTab("mesas")}
              className={`px-4 py-1.5 text-xs font-semibold rounded-xl transition-all duration-300 ${
                activeTab === "mesas"
                  ? "bg-white text-zinc-900 shadow-md shadow-purple-100"
                  : "text-zinc-500 hover:text-zinc-800"
              }`}
            >
              Mapeo de Mesas
            </button>
            <button
              onClick={() => setActiveTab("comanda")}
              className={`px-4 py-1.5 text-xs font-semibold rounded-xl transition-all duration-300 ${
                activeTab === "comanda"
                  ? "bg-white text-zinc-900 shadow-md shadow-purple-100"
                  : "text-zinc-500 hover:text-zinc-800"
              }`}
            >
              Crear Comanda Rápida
            </button>
          </div>

          <button
            onClick={() => setRole(null)}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-xl bg-purple-50 text-purple-700 border border-purple-100 hover:bg-purple-100 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="max-sm:hidden">Salir</span>
          </button>
        </div>
      </header>

      {/* Main interaction workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COMPONENT: List and Actions */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <AnimatePresence mode="wait">
            {activeTab === "mesas" ? (
              <motion.div
                key="tab-mesas"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-6"
              >
                {/* Tables Grid Layout */}
                <div className="bg-white p-5 rounded-3xl border border-[#ede7f6]/50 shadow-sm">
                  <div className="flex justify-between items-center mb-5 pb-3 border-b border-purple-50">
                    <div>
                      <h3 className="font-serif font-black text-lg text-zinc-805">Mapa de Comensales</h3>
                      <p className="text-xs text-zinc-500 font-sans mt-0.5">Gestione y actualice estados en tiempo real.</p>
                    </div>

                    <div className="flex gap-2 text-[10px] font-mono text-zinc-500 font-bold">
                      <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-emerald-250 border border-emerald-300 inline-block bg-[#e8f5e9]" />Libre</span>
                      <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-amber-250 border border-amber-300 inline-block bg-[#ffe0b2]" />Activa</span>
                      <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-[#f3e5f5] border border-purple-200 inline-block" />Reservada</span>
                      <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-red-156 bg-red-100 border border-red-200 inline-block" />Sucia</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {tables.map((tbl) => {
                      const isActive = selectedTable?.number === tbl.number;
                      const activeOrder = getTableActiveOrder(tbl.number);
                      
                      const tableColors = {
                        libre: "bg-emerald-50 border-emerald-205 text-emerald-800 hover:bg-emerald-100",
                        ocupada: "bg-[#ffe0b2] border-[#ffcc80] text-amber-900 hover:bg-[#ffe0b2]/80",
                        reservada: "bg-purple-50 border-purple-100 text-purple-800 hover:bg-purple-100",
                        sucia: "bg-red-50 border-red-100 text-red-800 hover:bg-red-100"
                      };

                      return (
                        <button
                          key={tbl.number}
                          onClick={() => setSelectedTable(tbl)}
                          className={`p-5 rounded-2xl border-2 transition-all flex flex-col justify-between items-center aspect-square ${
                            tableColors[tbl.status]
                          } ${isActive ? "ring-4 ring-purple-500/20 scale-[1.03]" : ""}`}
                        >
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider block">Mesa {tbl.number}</span>
                          <Utensils className="w-8 h-8 opacity-40 my-2" />
                          <div className="text-center">
                            <span className="text-xs font-bold block">{tbl.capacity} comensales</span>
                            {activeOrder ? (
                              <span className="text-[9px] font-mono font-bold bg-amber-500/10 px-1.5 py-0.5 rounded-full mt-1 inline-block capitalize">
                                {activeOrder.status}
                              </span>
                            ) : (
                              <span className="text-[9px] font-mono opacity-60 capitalize block">{tbl.status}</span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ) : (
              /* TAB: LA COMANDA WIZARD */
              <motion.div
                key="tab-comanda"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-6"
              >
                {/* Horizontal Category bar */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                  {(["Todos", "Entradas", "Especialidades", "Bebidas", "Postres", "Combos Rápidos"] as const).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 text-xs font-semibold rounded-xl shrink-0 whitespace-nowrap transition-all ${
                        selectedCategory === cat
                          ? "bg-purple-600 text-white font-bold shadow-md shadow-purple-100"
                          : "bg-white text-zinc-500 hover:text-zinc-800 border border-[#f0ebe3]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Comanda Picker layout */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {MENU_ITEMS.filter(it => selectedCategory === "Todos" || it.category === selectedCategory).map((item) => (
                    <div 
                      key={item.id} 
                      className="bg-white p-3.5 rounded-2xl border border-purple-50/50 hover:border-purple-300 transition-all flex items-center justify-between gap-3 shadow-xs"
                    >
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-12 h-12 rounded-xl object-cover shrink-0" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-zinc-850 truncate">{item.name}</h4>
                        <span className="text-[10px] font-mono text-purple-600 font-bold block mt-0.5">${item.price} MXN</span>
                      </div>
                      <button
                        onClick={() => addToComanda(item)}
                        className="p-1 px-2 text-[10px] font-black tracking-wide text-purple-700 bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-lg transition-colors shrink-0"
                      >
                        + Agregar
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* RIGHT COLUMN: Table Detail Drawer & Dynamic Cart */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 bg-white p-5 rounded-3xl border border-[#f0ebe3] shadow-md flex flex-col gap-4">
            
            {/* If checking mapped tables */}
            {activeTab === "mesas" ? (
              <div className="flex flex-col gap-4">
                <h3 className="font-serif font-black text-lg text-zinc-900 border-b border-purple-50 pb-3 block">
                  Información Mesa {selectedTable?.number}
                </h3>

                {selectedTable ? (
                  <div className="flex flex-col gap-4">
                    <div className="grid grid-cols-2 gap-3 font-mono text-xs text-zinc-500">
                      <div>
                        <span>ESTADO:</span>
                        <span className="font-black text-zinc-800 capitalize block mt-0.5">{selectedTable.status}</span>
                      </div>
                      <div>
                        <span>CAPACIDAD:</span>
                        <span className="font-black text-zinc-800 block mt-0.5">{selectedTable.capacity} personas</span>
                      </div>
                    </div>

                    {/* Table orders if occupied */}
                    {getTableActiveOrder(selectedTable.number) ? (
                      <div className="bg-[#fff9c4] p-3.5 rounded-2xl border border-[#ffe0b2] flex flex-col gap-1.5">
                        <span className="text-[9px] font-mono font-bold text-amber-800 uppercase block">Comanda Activa</span>
                        <p className="text-xs font-bold text-zinc-800">
                          {getTableActiveOrder(selectedTable.number)?.customerName}
                        </p>
                        <p className="text-[10px] font-mono text-zinc-500 mt-1">
                          Consumo: ${getTableActiveOrder(selectedTable.number)?.total} MXN
                        </p>
                        <p className="text-[10px] text-zinc-700 font-mono italic">
                          Estado en cocina: <span className="font-bold underline capitalize">{getTableActiveOrder(selectedTable.number)?.status}</span>
                        </p>
                      </div>
                    ) : (
                      <div className="py-6 text-center text-zinc-400 font-mono text-xs bg-zinc-50 rounded-2xl">
                        Mesa sin comandas activas
                      </div>
                    )}

                    {/* Available Actions to update table in rapid speed */}
                    <div className="flex flex-col gap-2 mt-2">
                      <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase">Cambiar Estado Manual:</span>
                      
                      <div className="flex flex-wrap gap-2">
                        {selectedTable.status === "sucia" && (
                          <button
                            onClick={() => handleCleanTable(selectedTable.number)}
                            className="flex-1 py-2 bg-emerald-10 w-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1"
                          >
                            <Utensils className="w-3.5 h-3.5" />
                            Limpiar & Desinfectar
                          </button>
                        )}

                        {selectedTable.status === "libre" && (
                          <button
                            onClick={() => handleOccupyTable(selectedTable.number)}
                            className="flex-1 py-2 bg-[#ffe0b2] hover:bg-[#ffe0b2]/85 border border-[#ffcc80] text-amber-900 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1"
                          >
                            <Users className="w-3.5 h-3.5" />
                            Sentar Clientes
                          </button>
                        )}

                        {selectedTable.status === "ocupada" && (
                          <p className="text-[10px] text-zinc-400 font-mono text-center italic">
                            * Espere a que el Administrador reciba el pago en Caja para liberar esta mesa automáticamente.
                          </p>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setComandaTable(selectedTable.number);
                        setActiveTab("comanda");
                      }}
                      className="w-full mt-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold transition-colors shadow-sm flex items-center justify-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Levantar Comanda para Mesa {selectedTable.number}
                    </button>
                  </div>
                ) : (
                  <p className="text-xs text-zinc-400">Por favor seleccione una mesa del mapa.</p>
                )}
              </div>
            ) : (
              /* If writing Comanda rapid flow */
              <div className="flex flex-col gap-4">
                <h3 className="font-serif font-black text-lg text-zinc-900 border-b border-purple-50 pb-3 block flex items-center gap-2">
                  <ClipboardList className="w-5 h-5 text-purple-600" />
                  Nueva Comanda
                </h3>

                {comandaCart.length === 0 ? (
                  <div className="py-12 flex flex-col items-center text-center text-zinc-400">
                    <Coffee className="w-12 h-12 stroke-[1.2] opacity-35 text-purple-400 mb-4" />
                    <p className="text-xs font-semibold uppercase font-mono tracking-wider">Mesa Vacía</p>
                    <p className="text-[11px] mt-1 max-w-[150px] leading-relaxed">Agregue alimentos del menú de mesero.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSendToKitchen} className="flex flex-col gap-4">
                    {/* Item list inside comanda */}
                    <div className="flex flex-col gap-2.5 max-h-[220px] overflow-y-auto pr-1">
                      {comandaCart.map((it) => (
                        <div key={it.menuItemId} className="flex justify-between items-center gap-2 p-2 bg-zinc-50 rounded-xl border border-zinc-100">
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-bold text-zinc-800 truncate">{it.name}</h4>
                            <span className="text-[9px] text-zinc-500 font-mono">${it.price} MXN</span>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => updateQuantity(it.menuItemId, it.quantity - 1)}
                              className="p-1 rounded bg-white border border-zinc-200 hover:text-purple-600 transition-colors"
                            >
                              <Minus className="w-2.5 h-2.5" />
                            </button>
                            <span className="text-xs font-bold w-4 text-center">{it.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(it.menuItemId, it.quantity + 1)}
                              className="p-1 rounded bg-white border border-zinc-200 hover:text-purple-600 transition-colors"
                            >
                              <Plus className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Selector inputs */}
                    <div className="flex flex-col gap-2.5 border-t border-purple-50 pt-4">
                      {/* Customer name */}
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-mono text-zinc-400 uppercase">Nombre Referencial</label>
                        <input
                          type="text"
                          required
                          value={comandaCustomer}
                          onChange={(e) => setComandaCustomer(e.target.value)}
                          placeholder="Ej. Sr. Juan Pérez"
                          className="w-full px-3 py-2 bg-[#faf8f5] focus:bg-white border border-[#ebdbe2] rounded-xl text-xs outline-none focus:border-purple-500 transition-all font-medium"
                        />
                      </div>

                      {/* Select Desk */}
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-mono text-zinc-400 uppercase">Número de Mesa</label>
                        <select
                          required
                          value={comandaTable}
                          onChange={(e) => setComandaTable(e.target.value)}
                          className="w-full px-3 py-2 bg-[#faf8f5] focus:bg-white border border-[#ebdbe2] rounded-xl text-xs outline-none focus:border-purple-500 transition-all font-bold text-purple-700 font-mono"
                        >
                          <option value="">-- Escoger Mesa --</option>
                          <option value="1">Mesa 1 (2 Pers)</option>
                          <option value="2">Mesa 2 (4 Pers)</option>
                          <option value="3">Mesa 3 (4 Pers)</option>
                          <option value="4">Mesa 4 (6 Pers)</option>
                          <option value="5">Mesa 5 (2 Pers)</option>
                          <option value="6">Mesa 6 (8 Pers)</option>
                          <option value="7">Mesa 7 (4 Pers)</option>
                          <option value="8">Mesa 8 (2 Pers)</option>
                        </select>
                      </div>

                      {/* Custom comments */}
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-mono text-zinc-400 uppercase">Notas Especiales</label>
                        <input
                          type="text"
                          value={comandaNotes}
                          onChange={(e) => setComandaNotes(e.target.value)}
                          placeholder="Ej. Término medio, sin cebolla..."
                          className="w-full px-3 py-2 bg-[#faf8f5] focus:bg-white border border-[#ebdbe2] rounded-xl text-xs outline-none focus:border-purple-500 transition-all font-mono italic text-zinc-600"
                        />
                      </div>
                    </div>

                    <div className="bg-[#faf8f5] p-3 rounded-xl border border-[#ede7f6]/50 flex justify-between items-center text-xs font-mono font-bold text-zinc-600">
                      <span>Total Neto:</span>
                      <span className="text-purple-700 text-sm font-black font-serif">${currentTotal} MXN</span>
                    </div>

                    <button
                      id="btn-waiter-submit"
                      type="submit"
                      className="w-full py-2.5 bg-purple-600 hover:bg-purple-750 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-purple-500/10 flex items-center justify-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Enviar Comanda Directa a Cocina
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* Quick alert bar code */}
            {successMsg && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-800 text-xs font-mono text-center flex items-center justify-center gap-1.5"
              >
                <Check className="w-4 h-4 text-emerald-600" />
                {successMsg}
              </motion.div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
