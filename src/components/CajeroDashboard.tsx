/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useRestaurant } from "../context/RestaurantContext";
import { Order, Reservation } from "../types";
import { 
  Wallet, DollarSign, ArrowUpRight, TrendingUp, CreditCard, 
  Sparkles, Calendar, Check, X, RotateCcw, RefreshCw, LogOut 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const CajeroDashboard: React.FC = () => {
  const { 
    orders, reservations, updateOrderPayment, updateReservationStatus, tables, clearAllData, setRole 
  } = useRestaurant();

  const [activeTab, setActiveTab] = useState<"caja" | "reservaciones" | "analiticas">("caja");
  const [selectedMethod, setSelectedMethod] = useState<{ [orderId: string]: "efectivo" | "tarjeta" }>({});

  // Calculations for Financial statistics
  const totalSales = orders
    .filter((o) => o.paymentStatus === "pagado")
    .reduce((sum, o) => sum + o.total, 0);

  const pendingCollectionOrders = orders.filter((o) => o.paymentStatus === "pendiente");
  const confirmedSalesCount = orders.filter((o) => o.paymentStatus === "pagado").length;

  const handleSelectPaymentMethod = (orderId: string, method: "efectivo" | "tarjeta") => {
    setSelectedMethod((prev) => ({ ...prev, [orderId]: method }));
  };

  const handleApprovePayment = (orderId: string) => {
    const method = selectedMethod[orderId] || "tarjeta"; // default to card if not clicked
    updateOrderPayment(orderId, "pagado", method);
  };

  // Safe reset for cashier testing
  const [showConfirmReset, setShowConfirmReset] = useState(false);

  return (
    <div className="min-h-screen bg-[#FCFAF7] text-zinc-800 flex flex-col font-sans select-none">
      {/* Pastel Luxury Header */}
      <header className="bg-[#FFFDFB] border-b border-[#EAE5DF] px-4 md:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 sticky top-0 z-20 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-100 text-[#C59235] shadow-sm">
            <Wallet className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-bold font-mono tracking-wider text-[#C59235] uppercase">Administrador de Dinero • Caja</h1>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#FAF6EE] text-[#C59235] border border-[#F1E4CE] uppercase">Cerrando Turno</span>
            </div>
            <p className="text-xs text-zinc-500 mt-0.5">Control de finanzas, arqueos y reservas de Don Chuy</p>
          </div>
        </div>

        {/* Section controllers */}
        <div className="flex items-center gap-3">
          <div className="flex bg-[#F2EDE7] p-1 rounded-xl border border-[#E4DDD5]">
            <button
              onClick={() => setActiveTab("caja")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                activeTab === "caja" ? "bg-white text-zinc-800 shadow" : "text-zinc-500 hover:text-zinc-750"
              }`}
            >
              Control Caja ({pendingCollectionOrders.length})
            </button>
            <button
              onClick={() => setActiveTab("reservaciones")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                activeTab === "reservaciones" ? "bg-white text-zinc-800 shadow" : "text-zinc-500 hover:text-zinc-750"
              }`}
            >
              Reservas ({reservations.filter(r => r.status === "pendiente").length})
            </button>
            <button
              onClick={() => setActiveTab("analiticas")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                activeTab === "analiticas" ? "bg-white text-zinc-800 shadow" : "text-zinc-500 hover:text-zinc-750"
              }`}
            >
              Estados de Cuenta
            </button>
          </div>

          <button
            onClick={() => setRole(null)}
            className="px-3 py-1.5 rounded-xl border border-[#E3DCCE] hover:bg-[#FDFCFB] text-xs font-semibold text-zinc-650 flex items-center gap-1.5 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="max-sm:hidden">Salir</span>
          </button>
        </div>
      </header>

      {/* Main Core Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8 flex flex-col gap-6">
        
        {/* TOP METRICS GRID (Elegant pastel panels with soft shadows) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          
          {/* Card 1: Revenue total */}
          <div className="bg-[#EFF5F0] border border-[#DEECE2] p-5 rounded-2xl flex items-center justify-between shadow-sm">
            <div>
              <span className="text-[10px] font-mono tracking-wider font-bold text-[#4D7253] block uppercase">Venta Total Entregada</span>
              <h3 className="text-3xl font-black font-serif text-[#3E5C43] mt-2">${totalSales} MXN</h3>
              <p className="text-[10px] text-zinc-500 mt-1 flex items-center gap-0.5">
                <TrendingUp className="w-3 h-3 text-emerald-500 inline" />
                <span>Cobro neto procesado</span>
              </p>
            </div>
            <div className="h-12 w-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>

          {/* Card 2: Pending money to collect */}
          <div className="bg-[#FFF4F4] border border-[#FFDFE1] p-5 rounded-2xl flex items-center justify-between shadow-sm">
            <div>
              <span className="text-[10px] font-mono tracking-wider font-bold text-[#C95C62] block uppercase">Por Cobrar en Caja</span>
              <h3 className="text-3xl font-black font-serif text-red-700 mt-2">
                ${pendingCollectionOrders.reduce((sum, o) => sum + o.total, 0)} MXN
              </h3>
              <p className="text-[10px] text-zinc-500 mt-1">{pendingCollectionOrders.length} mesas por saldar comanda</p>
            </div>
            <div className="h-12 w-12 rounded-xl bg-red-400/10 flex items-center justify-center text-[#C95C62]">
              <CreditCard className="w-6 h-6" />
            </div>
          </div>

          {/* Card 3: Orders count confirmed */}
          <div className="bg-[#FAF6EE] border border-[#F1E4CE] p-5 rounded-2xl flex items-center justify-between shadow-sm">
            <div>
              <span className="text-[10px] font-mono tracking-wider font-bold text-[#C59235] block uppercase">Transacciones Exitosas</span>
              <h3 className="text-3xl font-black font-serif text-amber-700 mt-2">{confirmedSalesCount} Boletos</h3>
              <p className="text-[10px] text-zinc-500 mt-1">Órdenes cobradas de forma segura</p>
            </div>
            <div className="h-12 w-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600">
              <ArrowUpRight className="w-6 h-6" />
            </div>
          </div>

          {/* Card 4: Total Reservations stats */}
          <div className="bg-[#F5F3F9] border border-[#E5E0F2] p-5 rounded-2xl flex items-center justify-between shadow-sm">
            <div>
              <span className="text-[10px] font-mono tracking-wider font-bold text-[#70659B] block uppercase">Total de Reservas</span>
              <h3 className="text-3xl font-black font-serif text-[#70659B] mt-2">
                {reservations.length} Agendadas
              </h3>
              <p className="text-[10px] text-zinc-500 mt-1">{reservations.filter((r) => r.status === "pendiente").length} por confirmar</p>
            </div>
            <div className="h-12 w-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-[#70659B]">
              <Calendar className="w-6 h-6" />
            </div>
          </div>

        </div>

        {/* BOTTOM ACTIVE TAB WORKSPACE */}
        <AnimatePresence mode="wait">
          
          {/* TAB 1: COBRO EN CAJA */}
          {activeTab === "caja" && (
            <motion.div
              key="tab-caja-content"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-[#FFFDFB] rounded-2xl p-6 border border-[#EAE5DF] shadow-sm flex flex-col gap-4"
            >
              <div>
                <h3 className="text-lg font-serif font-bold text-zinc-150 text-zinc-800">Caja Chica Terminal: Comandas para Liquidar</h3>
                <p className="text-xs text-zinc-500 mt-0.5">Apruebe pagos después de que el comensal ha completado su experiencia Don Chuy.</p>
              </div>

              {pendingCollectionOrders.length === 0 ? (
                <div className="py-20 text-center bg-[#FCFAF7] rounded-xl border border-dashed border-[#DFDACF] flex flex-col items-center">
                  <div className="p-4 rounded-full bg-[#EFF5F0] text-emerald-600 mb-2">
                    <Check className="w-10 h-10 stroke-[2.5]" />
                  </div>
                  <h4 className="text-sm font-bold text-zinc-700">¡Caja al Corriente!</h4>
                  <p className="text-xs text-zinc-500 mt-1">No hay tickets pendientes de pago en el módulo en este momento.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                  {pendingCollectionOrders.map((ord) => {
                    const activeMethod = selectedMethod[ord.id] || "tarjeta";

                    return (
                      <div key={ord.id} className="p-4 bg-[#FCFAF7] border border-[#ECE6DB] rounded-xl flex flex-col justify-between shadow-sm hover:border-[#C59235] transition-all">
                        <div>
                          <div className="flex items-center justify-between border-b border-[#ECE6DB] pb-2 mb-3">
                            <div>
                              <span className="text-[9px] font-mono tracking-wider font-bold text-zinc-400 block">FOLIO: {ord.id}</span>
                              <h4 className="text-sm font-bold text-zinc-700 mt-1">Para: {ord.customerName}</h4>
                            </div>
                            <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-md text-[9px] font-bold uppercase tracking-wider">
                              Por Cobrar
                            </span>
                          </div>

                          {/* Order items desglose */}
                          <div className="flex flex-col gap-1.5 bg-white p-3 rounded-lg border border-[#EBE5DB] mb-4">
                            {ord.items.map((i, idx) => (
                              <div key={idx} className="flex justify-between items-center text-xs">
                                <span className="text-zinc-650">{i.quantity}x {i.name}</span>
                                <span className="text-zinc-400 font-mono">${i.price * i.quantity}</span>
                              </div>
                            ))}
                            {ord.notes && (
                              <p className="text-[10px] text-zinc-400 mt-1 italic">"{ord.notes}"</p>
                            )}
                          </div>
                        </div>

                        {/* Interactive Checkout Drawer */}
                        <div className="flex flex-col gap-3 pt-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-zinc-500">Forma de Pago del Cliente:</span>

                            {/* Option buttons */}
                            <div className="flex gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleSelectPaymentMethod(ord.id, "efectivo")}
                                className={`px-2 py-1 text-[10px] font-bold rounded-lg border-2 transition-all ${
                                  activeMethod === "efectivo" 
                                    ? "bg-amber-100 border-[#C59235] text-[#C59235]" 
                                    : "bg-white border-zinc-200 text-zinc-500"
                                }`}
                              >
                                Efectivo
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSelectPaymentMethod(ord.id, "tarjeta")}
                                className={`px-2 py-1 text-[10px] font-bold rounded-lg border-2 transition-all ${
                                  activeMethod === "tarjeta" 
                                    ? "bg-amber-100 border-[#C59235] text-[#C59235]" 
                                    : "bg-white border-zinc-200 text-zinc-500"
                                }`}
                              >
                                Tarjeta
                              </button>
                            </div>
                          </div>

                          {/* Main cash trigger */}
                          <div className="flex items-center gap-3 bg-[#FAF6EE] p-2.5 rounded-xl border border-[#F1E4CE] justify-between">
                            <div>
                              <span className="text-[9px] text-zinc-400 font-mono block">VALOR COBRO</span>
                              <span className="text-md font-black text-amber-700">${ord.total} MXN</span>
                            </div>

                            <button
                              id={`cashier-approve-${ord.id}`}
                              onClick={() => handleApprovePayment(ord.id)}
                              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black text-xs rounded-xl shadow-md transition-colors flex items-center gap-1 uppercase tracking-widest"
                            >
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                              Saldar Ticket
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 2: GESTIÓN DE RESERVACIONES */}
          {activeTab === "reservaciones" && (
            <motion.div
              key="tab-reservas-content"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-[#FFFDFB] rounded-2xl p-6 border border-[#EAE5DF] shadow-sm flex flex-col gap-4"
            >
              <div>
                <h3 className="text-lg font-serif font-bold text-zinc-800">Soporte y Asignaciones de Reservas en Línea</h3>
                <p className="text-xs text-zinc-500 mt-0.5">Apruebe las citas entrantes de los clientes y vincúlelas a una mesa física al confirmar.</p>
              </div>

              {reservations.length === 0 ? (
                <div className="p-12 text-center text-xs text-zinc-500 font-mono">No se han ingresado solicitudes de reserva en línea.</div>
              ) : (
                <div className="flex flex-col gap-3 mt-2">
                  {reservations.map((res) => (
                    <div key={res.id} className="p-4 bg-[#FCFAF7] border border-[#ECE6DB] rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      
                      {/* Customer details */}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="text-sm font-bold text-zinc-700">{res.customerName}</h4>
                          <span className="px-1.5 py-0.5 bg-[#F5F3F9] text-[#70659B] rounded text-[9px] font-bold border border-[#E5E0F2]">
                            {res.guests} personas
                          </span>
                          <span className={`px-1.5 py-0.5 text-[9px] font-bold uppercase rounded ${
                            res.status === "confirmada" ? "bg-emerald-100 text-emerald-700" :
                            res.status === "cancelada" ? "bg-zinc-200 text-zinc-500" :
                            "bg-amber-100 text-amber-700"
                          }`}>
                            {res.status}
                          </span>
                        </div>

                        <p className="text-xs text-zinc-500 mt-1.5">
                          Tfno: {res.phone} • Email: {res.email}
                        </p>
                        
                        {res.notes && (
                          <p className="text-[10px] text-zinc-500 italic mt-1 bg-white p-2 border border-[#F1ECE1] rounded-lg">
                            " {res.notes} "
                          </p>
                        )}
                        
                        <p className="text-[9px] text-zinc-400 font-mono mt-1">Recibida el: {new Date(res.createdAt).toLocaleDateString()}</p>
                      </div>

                      {/* Date & Time display */}
                      <div className="bg-white p-3 rounded-lg border border-[#EBE5DB] flex flex-col items-center justify-center min-w-[110px] text-center self-stretch md:self-auto shadow-sm">
                        <span className="text-[10px] text-zinc-400 uppercase font-mono tracking-wider font-bold">Fecha de Visita</span>
                        <span className="text-xs font-bold text-zinc-700 mt-1">{res.date}</span>
                        <span className="text-sm font-black text-[#C59235] mt-0.5 font-mono">{res.time} Hrs</span>
                      </div>

                      {/* Action drawers */}
                      <div className="flex items-center gap-2 self-stretch md:self-auto justify-end border-t md:border-t-0 border-[#ECE6DB] pt-3 md:pt-0">
                        {res.status === "pendiente" ? (
                          <div className="flex items-center gap-2 w-full md:w-auto">
                            {/* Fast table selector drop */}
                            <div className="flex flex-col gap-0.5">
                              <span className="text-[8px] text-zinc-400 font-mono uppercase tracking-wider font-bold">Asignar Mesa</span>
                              <select
                                id={`assign-table-${res.id}`}
                                defaultValue=""
                                onChange={(e) => {
                                  if (e.target.value) {
                                    updateReservationStatus(res.id, "confirmada", e.target.value);
                                  }
                                }}
                                className="bg-white border border-[#DFDACF] rounded-lg text-xs py-1.5 px-2 outline-none font-bold text-[#C59235]"
                              >
                                <option value="">Establecer Mesa</option>
                                {tables
                                  .filter((t) => t.status === "libre")
                                  .map((t) => (
                                    <option key={t.number} value={t.number}>
                                      Mesa #{t.number} ({t.capacity} pers)
                                    </option>
                                  ))}
                              </select>
                            </div>

                            <button
                              id={`cancel-res-${res.id}`}
                              onClick={() => updateReservationStatus(res.id, "cancelada")}
                              className="p-2 border border-rose-250 hover:bg-[#FFF4F4] text-red-500 rounded-xl transition-colors shrink-0"
                              title="Declinar Reservación"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                            {res.tableNumber && (
                              <span className="font-bold text-zinc-650 bg-zinc-200/50 px-2 py-0.5 rounded">
                                Mesa Reservada #{res.tableNumber}
                              </span>
                            )}
                            
                            <button
                              onClick={() => updateReservationStatus(res.id, "pendiente", "")}
                              className="p-1 rounded bg-zinc-200/40 hover:bg-zinc-200 text-zinc-500"
                              title="Restablecer"
                            >
                              <RotateCcw className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 3: ESTADOS DE CUENTA Y ANALITICAS */}
          {activeTab === "analiticas" && (
            <motion.div
              key="tab-analiticas-content"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-6"
            >
              
              {/* Graphic report panel */}
              <div className="md:col-span-8 bg-[#FFFDFB] rounded-2xl p-6 border border-[#EAE5DF] shadow-sm">
                <h3 className="text-md font-serif font-bold text-zinc-800 mb-4">Comportamiento Financiero (Por horas)</h3>
                
                {/* SVG Beautiful Sparkline Bars of orders */}
                <div className="h-44 flex items-end justify-between gap-2 bg-[#FCFAF7] border border-[#ECE6DB] rounded-xl p-4 mt-2">
                  <div className="flex-1 flex flex-col items-center justify-end h-full">
                    <div className="w-5/6 bg-[#FFF0F0] border border-[#FFDFE1] rounded-t-lg h-[25%] hover:bg-[#FFD3D6] transition-all" title="12:00 - $185" />
                    <span className="text-[8px] font-mono text-zinc-400 mt-1.5">12 a 14 hrs</span>
                  </div>
                  <div className="flex-1 flex flex-col items-center justify-end h-full">
                    <div className="w-5/6 bg-[#FAF6EE] border border-[#F1E4CE] rounded-t-lg h-[45%] hover:bg-[#F2E5CC] transition-all" title="14:00 - $310" />
                    <span className="text-[8px] font-mono text-zinc-400 mt-1.5">14 a 16 hrs</span>
                  </div>
                  <div className="flex-1 flex flex-col items-center justify-end h-full">
                    <div className="w-5/6 bg-[#F5F3F9] border border-[#E5E0F2] rounded-t-lg h-[85%] hover:bg-[#E2DCEF] transition-all" title="16:00 - $915" />
                    <span className="text-[8px] font-mono text-zinc-400 mt-1.5">16 a 18 hrs</span>
                  </div>
                  <div className="flex-1 flex flex-col items-center justify-end h-full">
                    <div className="w-5/6 bg-[#EFF5F0] border border-[#DEECE2] rounded-t-lg h-[65%] hover:bg-[#DFECE2] transition-all" title="18:00 - $605" />
                    <span className="text-[8px] font-mono text-zinc-400 mt-1.5">18 a 22 hrs</span>
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="text-xs font-bold font-mono tracking-wider text-zinc-400 uppercase">Boletas Completadas del Día</h4>
                  <div className="flex flex-col gap-2 mt-3 division-y">
                    {orders.filter(o => o.paymentStatus === "pagado").map(o => (
                      <div key={o.id} className="text-xs py-1.5 flex justify-between items-center text-zinc-650 border-b border-dashed border-[#EAE5DF] last:border-0 pb-1.5">
                        <span>{o.customerName} ({o.paymentMethod || "Efectivo"})</span>
                        <span className="font-bold font-mono text-[#4D7253]">+ ${o.total} MXN</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Reset Box utility card */}
              <div className="md:col-span-4 bg-[#FFFDFB] rounded-2xl p-6 border border-[#EAE5DF] shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-md font-serif font-bold text-rose-700">Mantenimiento de Caja</h3>
                  <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                    Arquee la caja chica o reinicie los valores locales si desea borrar los registros de prueba y empezar de cero un nuevo turno.
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#FAF8F5]">
                  {!showConfirmReset ? (
                    <button
                      id="btn-trigger-reset"
                      onClick={() => setShowConfirmReset(true)}
                      className="w-full py-2 bg-[#FFF0F0] border border-[#FFDFE1] text-[#C95C62] hover:bg-rose-500 hover:text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Arqueo General / Reiniciar Caja
                    </button>
                  ) : (
                    <div className="flex flex-col gap-2 p-3 bg-red-50 border border-[#FFDFE1] rounded-xl text-xs">
                      <p className="font-semibold text-rose-800">¿Proceder con el Arqueo Ciego?</p>
                      <p className="text-[10px] text-zinc-500">Esto descargará los valores del localStorage y limpiará la base de datos.</p>
                      
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        <button
                          onClick={() => setShowConfirmReset(false)}
                          className="py-1 bg-white border border-zinc-200 text-zinc-505 rounded font-bold"
                        >
                          Cancelar
                        </button>
                        <button
                          id="btn-confirm-delete-all"
                          onClick={() => {
                            clearAllData();
                            setShowConfirmReset(false);
                          }}
                          className="py-1 bg-red-500 text-white hover:bg-red-600 rounded font-bold"
                        >
                          Sí, Borrar Todo
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  );
};
