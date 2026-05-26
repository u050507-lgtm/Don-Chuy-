/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { useRestaurant } from "../context/RestaurantContext";
import { Order, OrderStatus } from "../types";
import { ChefHat, Flame, Clock, Sparkles, Check, ArrowRight, AlertOctagon, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const ChefDashboard: React.FC = () => {
  const { orders, updateOrderStatus, setRole } = useRestaurant();
  const [activeLane, setActiveLane] = useState<"activas" | "completadas">("activas");

  // State to trigger elapsed time update
  const [, setSeconds] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 15000); // refresh relative indicators every 15s
    return () => clearInterval(interval);
  }, []);

  const activeOrders = orders.filter(
    (o) => o.status === "pendiente" || o.status === "preparando" || o.status === "listo"
  );
  
  const completedOrders = orders.filter(
    (o) => o.status === "entregado" || o.status === "cancelado"
  );

  const getElapsedTime = (isoString: string) => {
    const elapsedMs = Date.now() - new Date(isoString).getTime();
    const mins = Math.floor(elapsedMs / (1000 * 60));
    if (mins < 1) return "Hace un momento";
    return `${mins} min`;
  };

  const getUrgencyColor = (isoString: string, status: OrderStatus) => {
    if (status === "listo") return "border-[#c8e6c9] bg-[#e8f5e9]/70";
    const mins = Math.floor((Date.now() - new Date(isoString).getTime()) / (1000 * 60));
    if (mins >= 15) return "border-[#ffcbd1] bg-[#ffebee]";
    if (mins >= 8) return "border-[#ffe082] bg-[#fffde7]";
    return "border-[#ebdbe2] bg-white";
  };

  return (
    <div className="min-h-screen bg-[#faf8f6] text-zinc-800 flex flex-col font-sans select-none">
      
      {/* KDS Header Bar - Pastel Coral Style */}
      <header className="bg-white border-b border-[#ffebee] py-3.5 px-4 md:px-6 flex items-center justify-between sticky top-0 z-30 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="bg-[#ffebee] border border-[#ffcbd1] p-2.5 rounded-2xl shadow-sm">
            <ChefHat className="w-5 h-5 text-red-600 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-semibold bg-red-100 text-red-800 px-2.5 py-0.5 rounded-full font-mono uppercase tracking-wide">
                Monitor de Cocina (KDS)
              </span>
              <span className="h-2 w-2 rounded-full bg-red-500 animate-ping" />
            </div>
            <p className="text-xs text-zinc-500 font-medium">Recepción y Despacho en Tiempo Real</p>
          </div>
        </div>

        {/* Counter of active work */}
        <div className="flex items-center gap-3">
          <div className="text-right max-sm:hidden mr-2">
            <span className="text-[9px] text-zinc-400 font-mono font-bold block">PLATILLOS ACTIVOS</span>
            <span className="text-sm font-bold text-red-650 font-mono">
              {activeOrders.reduce((sum, o) => sum + o.items.reduce((sc, it) => sc + it.quantity, 0), 0)} piezas
            </span>
          </div>

          <div className="flex bg-[#f3edf2] p-1 border border-[#ebdbe2]/80 rounded-2xl">
            <button
              onClick={() => setActiveLane("activas")}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
                activeLane === "activas" ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-800"
              }`}
            >
              En Cola ({activeOrders.length})
            </button>
            <button
              onClick={() => setActiveLane("completadas")}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
                activeLane === "completadas" ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-800"
              }`}
            >
              Historial ({completedOrders.length})
            </button>
          </div>

          <button
            onClick={() => setRole(null)}
            className="flex items-center gap-1 px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-red-50 text-red-700 border border-red-100 hover:bg-red-100 transition-colors"
          >
            Salir KDS
          </button>
        </div>
      </header>

      {/* Main Board view */}
      <main className="flex-1 p-4 md:p-6 overflow-y-auto">
        <AnimatePresence mode="wait">
          {activeLane === "activas" ? (
            <motion.div
              key="lane-activas"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-6"
            >
              {/* Alert for slow items (if any over 15 mins) */}
              {activeOrders.some(
                (o) => o.status !== "listo" && Math.floor((Date.now() - new Date(o.createdAt).getTime()) / (1000 * 60)) >= 15
              ) && (
                <div className="bg-red-50 border border-[#ffcbd1] p-3 rounded-2xl flex items-center gap-3">
                  <AlertOctagon className="w-5 h-5 text-red-550 animate-bounce shrink-0" />
                  <p className="text-xs text-red-700 leading-relaxed font-mono">
                    <span className="font-bold">ORDEN DEMORADA:</span> Hay comandas en cocina superando el tiempo sugerido de terminación (15 minutos). Priorice la preparación de las tarjetas en color rojizo.
                  </p>
                </div>
              )}

              {activeOrders.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-20 bg-white rounded-3xl border border-[#f0ebe3] text-center">
                  <div className="p-4 rounded-full bg-[#fdf5e6] border border-[#f5ebdb] mb-4">
                    <Flame className="w-12 h-12 stroke-[1.2] text-[#c59235]" />
                  </div>
                  <h3 className="text-lg font-serif font-black text-zinc-800">Fogones Listos</h3>
                  <p className="text-xs text-zinc-500 max-w-xs mt-1 font-medium">
                    No hay solicitudes en la mesa. Mantenga los insumos a temperatura ambiente.
                  </p>
                </div>
              ) : (
                /* Grid of orders */
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {activeOrders.map((ord) => {
                    const statusStyles = {
                      pendiente: "border-l-amber-400 text-amber-700 bg-amber-500/5",
                      preparando: "border-l-red-400 text-red-700 bg-red-500/5",
                      listo: "border-l-emerald-400 text-emerald-700 bg-emerald-500/5",
                      entregado: "border-l-zinc-300 text-zinc-400",
                      cancelado: "border-l-red-300 text-red-500"
                    };

                    return (
                      <motion.div
                        layout
                        key={ord.id}
                        className={`rounded-2xl border-2 flex flex-col justify-between overflow-hidden shadow-xs transition-all duration-300 ${getUrgencyColor(
                          ord.createdAt,
                          ord.status
                        )}`}
                      >
                        <div>
                          {/* Order Card Head */}
                          <div className={`p-4 border-b border-zinc-100 flex items-center justify-between border-l-4 ${statusStyles[ord.status]}`}>
                            <div>
                              <div>
                                <span className="text-[10px] font-mono font-bold tracking-wider uppercase block text-zinc-450">
                                  {ord.type === "mesa" ? `Mesa ${ord.tableNumber}` : "Para Llevar"}
                                </span>
                              </div>
                              <h4 className="text-sm font-black text-zinc-900 mt-1 line-clamp-1">{ord.customerName}</h4>
                            </div>

                            <div className="flex flex-col items-end gap-1 shrink-0">
                              <div className="flex items-center gap-1 text-[10px] font-mono font-bold text-zinc-500 bg-zinc-100 py-0.5 px-2 rounded-lg">
                                <Clock className="w-3 h-3 text-zinc-400" />
                                <span>{getElapsedTime(ord.createdAt)}</span>
                              </div>
                              {ord.waiterName && (
                                <span className="text-[9px] font-mono font-black text-purple-600">{ord.waiterName}</span>
                              )}
                            </div>
                          </div>

                          {/* Plate list */}
                          <div className="p-4 flex flex-col gap-3">
                            <span className="text-[9px] font-mono tracking-wider font-bold text-zinc-450 block uppercase">
                              Comanda técnica de cocina:
                            </span>

                            <div className="flex flex-col gap-2 bg-zinc-50/50 p-2.5 rounded-xl border border-zinc-100">
                              {ord.items.map((item, index) => (
                                <div key={index} className="flex justify-between items-start gap-2 text-xs border-b border-zinc-200/50 pb-1.5 last:border-0 last:pb-0">
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                      <span className="px-2 py-0.5 bg-[#EFF5F0] border border-[#DEECE2] text-[#4D7253] text-[10px] font-mono font-bold rounded-lg shrink-0">
                                        {item.quantity}x
                                      </span>
                                      <span className="text-zinc-805 font-bold font-serif">{item.name}</span>
                                    </div>
                                    {item.notes && (
                                      <p className="text-[10px] text-zinc-500 font-mono mt-1.5 italic pl-7 bg-white p-1 rounded border border-[#f5f0e8]/80">
                                        Instrucción: "{item.notes}"
                                      </p>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>

                            {ord.notes && (
                              <div className="p-2 bg-amber-50 rounded-lg border border-amber-100 text-[10px] text-amber-800 font-mono italic">
                                Nota del Despacho: "{ord.notes}"
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Action status update */}
                        <div className="p-4 bg-white border-t border-zinc-100 flex items-center justify-between gap-2">
                          <span className="text-[9px] font-mono text-zinc-400 font-bold uppercase tracking-wider">
                            Est: <span className="font-extrabold text-[#c59235] lowercase font-sans">{ord.status}</span>
                          </span>

                          <div className="flex items-center gap-1.5">
                            {ord.status === "pendiente" && (
                              <button
                                id={`chef-prepare-${ord.id}`}
                                onClick={() => updateOrderStatus(ord.id, "preparando")}
                                className="px-3.5 py-2 bg-amber-100 hover:bg-[#ffe082] text-amber-900 border border-amber-250 font-bold text-xs rounded-xl transition-colors flex items-center gap-1"
                              >
                                <span>Iniciar Cocción</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            )}

                            {ord.status === "preparando" && (
                              <button
                                id={`chef-ready-${ord.id}`}
                                onClick={() => updateOrderStatus(ord.id, "listo")}
                                className="px-3 py-2 bg-emerald-100 hover:bg-emerald-250 text-emerald-900 border border-emerald-200 font-bold text-xs rounded-xl transition-colors flex items-center gap-1"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>¡Terminado!</span>
                              </button>
                            )}

                            {ord.status === "listo" && (
                              <span className="text-[10px] font-extrabold text-[#4D7253] bg-[#E8F5E9] border border-[#DEECE2] px-2.5 py-1 rounded-xl font-mono flex items-center gap-1">
                                <Check className="w-3.5 h-3.5" />
                                Listo en Barra
                              </span>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          ) : (
            /* Historial of served/completed orders */
            <motion.div
              layout
              key="lane-completadas"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white rounded-3xl border border-[#efeae2]/80 overflow-hidden shadow-xs"
            >
              <div className="p-4.5 border-b border-zinc-100 bg-zinc-50/50">
                <h3 className="text-zinc-800 font-bold text-sm">Historial Despachado del Turno</h3>
                <p className="text-xs text-zinc-500">Muestra comandas entregadas o canceladas hoy en el local.</p>
              </div>

              {completedOrders.length === 0 ? (
                <div className="p-12 text-center text-xs text-zinc-400 font-mono">No se han registrado despachos en este turno.</div>
              ) : (
                <div className="p-4 divide-y divide-zinc-100 bg-white">
                  {completedOrders.map((ord) => (
                    <div key={ord.id} className="py-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black text-zinc-850">{ord.customerName}</span>
                          <span className="text-[9px] font-mono text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded-lg uppercase">
                            {ord.type === "mesa" ? `Mesa ${ord.tableNumber}` : "Llevar"}
                          </span>
                        </div>
                        <p className="text-[10px] text-zinc-400 font-mono mt-0.5">
                          Consumo: ${ord.total} MXN • Despacho: {new Date(ord.createdAt).toLocaleTimeString()}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-0.5 text-[9px] font-bold uppercase rounded-lg ${
                          ord.status === "entregado" ? "bg-emerald-50 text-emerald-800 border border-emerald-200" : "bg-zinc-100 text-zinc-650"
                        }`}>
                          {ord.status === "entregado" ? "Servido" : "Cancelado"}
                        </span>
                        
                        {/* Quick restore in case is mistake */}
                        <button
                          onClick={() => updateOrderStatus(ord.id, "preparando")}
                          className="p-1.5 rounded-lg bg-zinc-50 hover:bg-zinc-150 text-zinc-500 hover:text-red-700 transition-colors border border-zinc-100"
                          title="Retornar a Cocina"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};
