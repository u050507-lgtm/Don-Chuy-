/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useRestaurant } from "../context/RestaurantContext";
import { MENU_ITEMS } from "../data/menu";
import { MenuItem, FoodCategory, OrderItem, OrderType } from "../types";
import { 
  ShoppingBag, Calendar, Check, Clock, Sparkles, LogOut, Trash2, 
  MapPin, Flame, Heart, ChevronRight, ClipboardList, Plus, Minus 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const ClienteDashboard: React.FC = () => {
  const { addOrder, addReservation, orders, setRole } = useRestaurant();

  // Navigation states
  const [activeTab, setActiveTab] = useState<"menu" | "reservar" | "mis-pedidos">("menu");
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory | "Todos">("Todos");
  
  // Filtering tools
  const [filterSpicy, setFilterSpicy] = useState(false);
  const [filterVegan, setFilterVegan] = useState(false);
  const [filterPopular, setFilterPopular] = useState(false);

  // Cart state
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [orderType, setOrderType] = useState<OrderType>("llevar");
  const [tableNumber, setTableNumber] = useState<string>("");
  const [customerName, setCustomerName] = useState("");
  const [orderNotes, setOrderNotes] = useState("");
  const [isOrdering, setIsOrdering] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);

  // Reservation state
  const [resName, setResName] = useState("");
  const [resPhone, setResPhone] = useState("");
  const [resEmail, setResEmail] = useState("");
  const [resGuests, setResGuests] = useState(4);
  const [resDate, setResDate] = useState("");
  const [resTime, setResTime] = useState("");
  const [resNotes, setResNotes] = useState("");
  const [isReserving, setIsReserving] = useState(false);
  const [resSuccess, setResSuccess] = useState<boolean>(false);

  // Filter food items
  const filteredItems = MENU_ITEMS.filter((item) => {
    if (selectedCategory !== "Todos" && item.category !== selectedCategory) return false;
    if (filterSpicy && !item.spicy) return false;
    if (filterVegan && !item.vegan) return false;
    if (filterPopular && !item.popular) return false;
    return true;
  });

  // Cart operations
  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.menuItemId === item.id);
      if (existing) {
        return prev.map((i) =>
          i.menuItemId === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { menuItemId: item.id, name: item.name, quantity: 1, price: item.price }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((i) => i.menuItemId !== itemId));
  };

  const updateQuantity = (itemId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.menuItemId === itemId ? { ...i, quantity: qty } : i))
    );
  };

  const cartTotal = cart.reduce((acc, curr) => acc + curr.price * curr.quantity, 0);

  // Check out order
  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) return;
    if (cart.length === 0) return;
    if (orderType === "mesa" && !tableNumber) return;

    setIsOrdering(true);

    setTimeout(() => {
      const placed = addOrder({
        customerName: orderType === "mesa" ? `${customerName} (Mesa ${tableNumber})` : customerName,
        type: orderType,
        tableNumber: orderType === "mesa" ? tableNumber : undefined,
        items: cart,
        total: cartTotal,
        notes: orderNotes,
        paymentStatus: "pendiente",
      });

      setOrderSuccess(placed.id);
      setCart([]);
      setCustomerName("");
      setTableNumber("");
      setOrderNotes("");
      setIsOrdering(false);
    }, 800);
  };

  // Submit Reservation
  const handlePlaceReservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resName || !resPhone || !resEmail || !resDate || !resTime) return;

    setIsReserving(true);

    setTimeout(() => {
      addReservation({
        customerName: resName,
        phone: resPhone,
        email: resEmail,
        guests: resGuests,
        date: resDate,
        time: resTime,
        notes: resNotes,
      });

      setResSuccess(true);
      setIsReserving(false);
      setResName("");
      setResPhone("");
      setResEmail("");
      setResNotes("");
    }, 900);
  };

  return (
    <div className="min-h-screen bg-[#fcfaf6] text-zinc-800 flex flex-col font-sans select-none">
      
      {/* Header with fresh pastel branding */}
      <header className="sticky top-0 bg-white/90 backdrop-blur-md border-b border-[#f3ebde] z-30 py-3 px-4 md:px-8 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-[#fff9eb] border border-[#f1e4ce] p-2.5 rounded-2xl shadow-xs">
              <Flame className="w-5 h-5 text-[#c59235]" />
            </div>
            <div>
              <p className="text-xl font-serif font-black tracking-tight text-zinc-900">
                Don <span className="text-[#c59235]">Chuy</span>
              </p>
              <p className="text-[10px] text-zinc-400 tracking-wider font-bold uppercase font-mono">Gastronomía Selecta</p>
            </div>
          </div>

          {/* Quick Nav Tabs */}
          <div className="flex bg-[#F3EDF2] p-1 border border-[#ebdbe2]/50 rounded-2xl max-md:hidden">
            <button
              id="tab-menu"
              onClick={() => { setActiveTab("menu"); setOrderSuccess(null); }}
              className={`px-4 py-1.5 text-xs font-semibold rounded-xl transition-all duration-350 ${
                activeTab === "menu" ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-850"
              }`}
            >
              Menú Digital
            </button>
            <button
              id="tab-reservar"
              onClick={() => { setActiveTab("reservar"); setResSuccess(false); }}
              className={`px-4 py-1.5 text-xs font-semibold rounded-xl transition-all duration-350 ${
                activeTab === "reservar" ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-850"
              }`}
            >
              Reservar Mesa
            </button>
            <button
              id="tab-pedidos"
              onClick={() => setActiveTab("mis-pedidos")}
              className={`px-4 py-1.5 text-xs font-semibold rounded-xl transition-all duration-355 relative ${
                activeTab === "mis-pedidos" ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-850"
              }`}
            >
              Rastrear Pedido
              {orders.filter(o => o.status !== "entregado" && o.status !== "cancelado" && o.id.startsWith("order-")).length > 0 && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-500 border-2 border-white rounded-full animate-pulse" />
              )}
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="btn-cambiar-rol"
              onClick={() => setRole(null)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-zinc-200 bg-white text-xs font-semibold text-zinc-500 hover:bg-[#FAF6EE] hover:text-[#c59235] hover:border-[#f1e4ce] transition-colors shadow-xs"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="max-sm:hidden">Cambiar Rol</span>
            </button>
          </div>
        </div>

        {/* Small Screen Layout Tabs */}
        <div className="md:hidden flex justify-around mt-3 border-t border-zinc-100 pt-2 bg-white">
          <button
            onClick={() => { setActiveTab("menu"); setOrderSuccess(null); }}
            className={`flex flex-col items-center gap-1 text-[11px] font-bold transition-colors ${
              activeTab === "menu" ? "text-[#c59235]" : "text-zinc-400"
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            Menú
          </button>
          <button
            onClick={() => { setActiveTab("reservar"); setResSuccess(false); }}
            className={`flex flex-col items-center gap-1 text-[11px] font-bold transition-colors ${
              activeTab === "reservar" ? "text-[#c59235]" : "text-zinc-400"
            }`}
          >
            <Calendar className="w-4 h-4" />
            Reservar
          </button>
          <button
            onClick={() => setActiveTab("mis-pedidos")}
            className={`flex flex-col items-center gap-1 text-[11px] font-bold transition-colors relative ${
              activeTab === "mis-pedidos" ? "text-[#c59235]" : "text-zinc-400"
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            Rastrear
            {orders.filter(o => o.status !== "entregado" && o.status !== "cancelado" && o.id.startsWith("order-")).length > 0 && (
              <span className="absolute top-0 right-2 w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
            )}
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 z-10">
        
        {/* Left Area: Main Content */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <AnimatePresence mode="wait">
            
            {/* SUBTAB 1: MENU CONTAINER */}
            {activeTab === "menu" && (
              <motion.div
                key="tab-menu-content"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="flex flex-col gap-6"
              >
                {/* Promo Banner / Quick Combos in lively, soft pastel cream */}
                <div className="rounded-3xl p-6 bg-[#FAF6EE] border border-[#f1e4ce] relative overflow-hidden shadow-xs">
                  <div className="absolute right-[-40px] bottom-[-40px] opacity-15 blur-xl w-60 h-60 rounded-full bg-amber-400 pointer-events-none animate-pulse" />
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-[#c59235]" />
                    <span className="text-[10px] font-mono font-bold tracking-widest text-[#a6792a] uppercase">Velocidad Don Chuy Fast-Track</span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-serif font-black text-zinc-900 leading-tight">
                    ¿Mucho apetito? Pruebe los <span className="text-[#c59235]">Combos Rápidos</span>
                  </h2>
                  <p className="text-xs text-zinc-500 mt-2 max-w-xl leading-relaxed font-medium">
                    Diseñados especialmente por el chef para prepararse en cocina en un tiempo menor a 10 minutos. ¡Ahorre tiempo y disfrute del sabor más icónico!
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
                    {MENU_ITEMS.filter(it => it.category === "Combos Rápidos").map(item => (
                      <div key={item.id} className="p-4 bg-white rounded-2xl border border-[#efeae2]/80 hover:border-[#dfb15b]/30 transition-all flex justify-between items-center gap-4 shadow-xs">
                        <div className="flex-1 min-w-0">
                          <span className="px-2 py-0.5 bg-[#EFF5F0] text-[#4D7253] text-[9px] font-mono font-black rounded-lg block w-max mb-1.5 uppercase tracking-wide">
                            Despacho Express
                          </span>
                          <h4 className="text-xs font-black text-zinc-800 truncate">{item.name}</h4>
                          <p className="text-xs font-bold text-[#c59235] mt-0.5">${item.price} MXN</p>
                        </div>
                        <button
                          id={`quick-add-${item.id}`}
                          onClick={() => addToCart(item)}
                          className="px-3 py-2 bg-[#dfb15b] hover:bg-amber-400 text-zinc-950 font-black text-xs rounded-xl transition-colors shrink-0 flex items-center gap-1 shadow-sm shadow-amber-500/5"
                        >
                          <Plus className="w-3.5 h-3.5 stroke-[3]" />
                          Agregar
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Filters Row */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
                    <h3 className="text-base font-serif font-black text-zinc-900">La Carta Selecta</h3>
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => { setFilterPopular(!filterPopular); }}
                        className={`px-3 py-1 text-[11px] font-semibold rounded-full border transition-colors flex items-center gap-1 ${
                          filterPopular ? "bg-amber-50 border-amber-300 text-zinc-900" : "bg-white border-zinc-200 text-zinc-550 hover:bg-zinc-50"
                        }`}
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        Popular
                      </button>
                      <button
                        onClick={() => { setFilterSpicy(!filterSpicy); }}
                        className={`px-3 py-1 text-[11px] font-semibold rounded-full border transition-colors flex items-center gap-1 ${
                          filterSpicy ? "bg-red-100 border-red-200 text-red-800" : "bg-white border-zinc-200 text-zinc-550 hover:bg-zinc-50"
                        }`}
                      >
                        <Flame className="w-3.5 h-3.5" />
                        Picante
                      </button>
                      <button
                        onClick={() => { setFilterVegan(!filterVegan); }}
                        className={`px-3 py-1 text-[11px] font-semibold rounded-full border transition-colors flex items-center gap-1 ${
                          filterVegan ? "bg-emerald-100 border-emerald-200 text-emerald-800" : "bg-white border-zinc-200 text-zinc-550 hover:bg-zinc-50"
                        }`}
                      >
                        <Heart className="w-3.5 h-3.5" />
                        Vegano
                      </button>
                    </div>
                  </div>

                  {/* Horizontal Scroll categories */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                    {(["Todos", "Entradas", "Especialidades", "Bebidas", "Postres", "Combos Rápidos"] as const).map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 py-2 text-xs font-bold rounded-xl shrink-0 whitespace-nowrap transition-all duration-200 ${
                          selectedCategory === cat
                            ? "bg-zinc-900 text-white shadow-sm"
                            : "bg-white text-zinc-400 hover:text-zinc-700 border border-zinc-200/60"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Menu items Grid */}
                {filteredItems.length === 0 ? (
                  <div className="p-12 text-center bg-white border border-[#f0ebe3] rounded-3xl">
                    <p className="text-xs text-zinc-400 font-mono">No se encontraron delicias con tus criterios de búsqueda.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredItems.map((item) => (
                      <div
                        key={item.id}
                        className="group flex flex-col md:flex-row gap-4 bg-white p-4 rounded-3xl border border-[#efeae2] hover:border-amber-400/50 hover:shadow-md transition-all duration-300"
                      >
                        <div className="relative w-full md:w-28 h-28 shrink-0 overflow-hidden rounded-2xl bg-zinc-100">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                          />
                          {item.popular && (
                            <span className="absolute top-2 left-2 px-2 py-0.5 bg-[#FAF6EE] text-[#c59235] text-[8px] font-bold tracking-wider uppercase rounded-md shadow-xs">
                              Favorito
                            </span>
                          )}
                        </div>

                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-1">
                              <h4 className="text-zinc-800 font-black font-serif text-sm md:text-base leading-tight">
                                {item.name}
                              </h4>
                              <span className="text-xs font-bold text-[#c59235] whitespace-nowrap bg-[#fff9eb] px-2.5 py-0.5 border border-[#f1e4ce] rounded-lg">
                                ${item.price}
                              </span>
                            </div>
                            <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed font-medium">
                              {item.description}
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-4 mt-3 pt-2 border-t border-[#fcfbf9]/50">
                            <div className="flex items-center gap-2 text-[10px] text-zinc-400 font-mono font-bold">
                              <Clock className="w-3.5 h-3.5 text-zinc-400" />
                              <span>{item.prepTime} min</span>
                              {item.spicy && <Flame className="w-3.5 h-3.5 text-red-500 shrink-0 ml-1" title="Picante" />}
                              {item.vegan && <Heart className="w-3.5 h-3.5 text-emerald-500 shrink-0 ml-1" title="Vegano" />}
                            </div>

                            <button
                              id={`item-add-${item.id}`}
                              onClick={() => addToCart(item)}
                              className="px-3.5 py-1.5 bg-[#EFF5F0] hover:bg-[#c8e6c9]/40 text-[#4D7253] hover:text-[#3d5b42] font-black text-xs rounded-xl border border-[#DEECE2] transition-colors"
                            >
                              + Agregar
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* SUBTAB 2: RESERVATIONS FORM */}
            {activeTab === "reservar" && (
              <motion.div
                key="tab-res-content"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="p-6 bg-white rounded-3xl border border-[#efeae2]"
              >
                {!resSuccess ? (
                  <form onSubmit={handlePlaceReservation} className="flex flex-col gap-6">
                    <div className="border-b border-[#f3ebde] pb-3">
                      <h3 className="text-xl font-serif font-black text-zinc-900">Reservar Mesa en Línea</h3>
                      <p className="text-xs text-zinc-500 mt-1">
                        Disfrute de un espacio reservado de forma directa. Nuestro sistema automático coordinará su bienvenida.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="flex flex-col gap-1.5 focus-within:text-[#c59235] transition-colors">
                        <label className="text-[10px] font-mono font-bold text-zinc-400 uppercase">Nombre Completo</label>
                        <input
                          id="res-name-input"
                          type="text"
                          required
                          value={resName}
                          onChange={(e) => setResName(e.target.value)}
                          placeholder="Don Francisco González"
                          className="bg-[#faf8f5] focus:bg-white transition-all border border-[#ebdbe2] focus:border-[#dfb15b] rounded-xl px-4 py-2.5 text-sm text-zinc-800 outline-none font-medium"
                        />
                      </div>

                      {/* Phone */}
                      <div className="flex flex-col gap-1.5 focus-within:text-[#c59235] transition-colors">
                        <label className="text-[10px] font-mono font-bold text-zinc-400 uppercase">Teléfono de Contacto</label>
                        <input
                          id="res-phone-input"
                          type="tel"
                          required
                          value={resPhone}
                          onChange={(e) => setResPhone(e.target.value)}
                          placeholder="55-1234-5678"
                          className="bg-[#faf8f5] focus:bg-white transition-all border border-[#ebdbe2] focus:border-[#dfb15b] rounded-xl px-4 py-2.5 text-sm text-zinc-800 outline-none font-medium font-mono"
                        />
                      </div>

                      {/* Email */}
                      <div className="flex flex-col gap-1.5 focus-within:text-[#c59235] transition-colors">
                        <label className="text-[10px] font-mono font-bold text-zinc-400 uppercase">Correo Electrónico</label>
                        <input
                          id="res-email-input"
                          type="email"
                          required
                          value={resEmail}
                          onChange={(e) => setResEmail(e.target.value)}
                          placeholder="visita@donchuy.com"
                          className="bg-[#faf8f5] focus:bg-white transition-all border border-[#ebdbe2] focus:border-[#dfb15b] rounded-xl px-4 py-2.5 text-sm text-zinc-800 outline-none font-medium"
                        />
                      </div>

                      {/* Guests */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-mono font-bold text-zinc-400 uppercase">Número de Comensales</label>
                        <div className="flex items-center gap-3 bg-[#faf8f5] border border-[#ebdbe2] px-3 py-1.5 rounded-xl">
                          <button
                            type="button"
                            onClick={() => setResGuests(Math.max(1, resGuests - 1))}
                            className="p-1 text-zinc-500 hover:text-zinc-850 hover:bg-white rounded transition-colors shadow-xs"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="flex-1 text-center text-sm font-bold text-zinc-700">{resGuests} personas</span>
                          <button
                            type="button"
                            onClick={() => setResGuests(Math.min(12, resGuests + 1))}
                            className="p-1 text-zinc-500 hover:text-zinc-850 hover:bg-white rounded transition-colors shadow-xs"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Date */}
                      <div className="flex flex-col gap-1.5 focus-within:text-[#c59235] transition-colors">
                        <label className="text-[10px] font-mono font-bold text-zinc-400 uppercase">Fecha de su Reserva</label>
                        <input
                          id="res-date-input"
                          type="date"
                          required
                          value={resDate}
                          onChange={(e) => setResDate(e.target.value)}
                          className="bg-[#faf8f5] focus:bg-white transition-all border border-[#ebdbe2] focus:border-[#dfb15b] rounded-xl px-4 py-2.5 text-sm text-zinc-800 outline-none font-mono font-bold"
                        />
                      </div>

                      {/* Time */}
                      <div className="flex flex-col gap-1.5 focus-within:text-[#c59235] transition-colors">
                        <label className="text-[10px] font-mono font-bold text-zinc-400 uppercase">Hora de la Reserva</label>
                        <input
                          id="res-time-input"
                          type="time"
                          required
                          value={resTime}
                          onChange={(e) => setResTime(e.target.value)}
                          className="bg-[#faf8f5] focus:bg-white transition-all border border-[#ebdbe2] focus:border-[#dfb15b] rounded-xl px-4 py-2.5 text-sm text-zinc-800 outline-none font-mono font-bold"
                        />
                      </div>
                    </div>

                    {/* Custom Notes */}
                    <div className="flex flex-col gap-1.5 focus-within:text-[#c59235] transition-colors">
                      <label className="text-[10px] font-mono font-bold text-zinc-400 uppercase">Requisitos especiales (Opcional)</label>
                      <textarea
                        value={resNotes}
                        onChange={(e) => setResNotes(e.target.value)}
                        placeholder="Ej. Silla para niños pequeños, cercanía a ventana, alergias..."
                        rows={3}
                        className="bg-[#faf8f5] focus:bg-white transition-all border border-[#ebdbe2] focus:border-[#dfb15b] rounded-xl px-4 py-2.5 text-sm text-zinc-800 outline-none resize-none font-medium"
                      />
                    </div>

                    <button
                      id="btn-confirm-res"
                      type="submit"
                      disabled={isReserving}
                      className="w-full mt-2 py-3 bg-[#dfb15b] hover:bg-amber-500 text-zinc-950 text-sm font-black rounded-xl transition-all shadow-md shadow-amber-500/10 flex items-center justify-center gap-2"
                    >
                      {isReserving ? (
                        <>
                          <div className="w-4 h-4 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin" />
                          Creando registro...
                        </>
                      ) : (
                        <>
                          <Calendar className="w-4.5 h-4.5" />
                          Confirmar mi Reserva en Don Chuy
                        </>
                      )}
                    </button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center text-center py-10"
                  >
                    <div className="p-4 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 mb-4 animate-bounce">
                      <Check className="w-12 h-12 stroke-[3]" />
                    </div>
                    <h3 className="text-2xl font-serif font-black text-[#3d5b42]">¡Mesa Reservada!</h3>
                    <p className="text-xs text-zinc-500 mt-2 max-w-sm font-medium">
                      Su reserva ha sido inyectada al libro de visitas de Don Chuy. El cajero/administrador confirmará su espacio.
                    </p>
                    <div className="mt-6 p-4 rounded-2xl bg-[#fcfbf9] border border-[#f0ebe3] w-full max-w-md text-left font-mono text-xs text-zinc-500 flex flex-col gap-2">
                      <p><span className="text-zinc-400">CLIENTE:</span> {resName || "Francisco Pérez"}</p>
                      <p><span className="text-zinc-400">HORA:</span> {resTime} • {resDate}</p>
                      <p><span className="text-zinc-400">ESTADO:</span> <span className="text-amber-600 font-bold">Reserva Pendiente de Confirmación</span></p>
                    </div>

                    <button
                      onClick={() => setResSuccess(false)}
                      className="mt-8 text-xs font-mono font-bold text-[#c59235] hover:text-amber-500 underline underline-offset-4"
                    >
                      Realizar otra reserva
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* SUBTAB 3: ACTIVE TRACKER */}
            {activeTab === "mis-pedidos" && (
              <motion.div
                key="tab-tracking-content"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="flex flex-col gap-6"
              >
                <div className="p-6 bg-white rounded-3xl border border-[#efeae2]">
                  <h3 className="text-xl font-serif font-black text-zinc-900">Estado de Pedidos en Vivo</h3>
                  <p className="text-xs text-zinc-500 mt-1">
                    Siga el curso de preparación técnica de su platillo por nuestro Chef.
                  </p>

                  <div className="flex flex-col gap-4 mt-6">
                    {orders.filter(o => o.id.startsWith("order-")).length === 0 ? (
                      <div className="py-12 text-center bg-zinc-50/50 w-full rounded-2xl border border-dashed border-[#efeae2]">
                        <p className="text-xs font-mono font-semibold text-zinc-400">Aún no hay comandas ingresadas en esta sesión de pruebas.</p>
                      </div>
                    ) : (
                      orders.filter(o => o.id.startsWith("order-")).map((ord) => (
                        <div key={ord.id} className="p-5 bg-white rounded-2xl border border-[#efeae2] shadow-xs">
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-zinc-150 pb-3 mb-4">
                            <div>
                              <span className="text-[10px] font-mono font-bold text-zinc-400 block uppercase">Folio: {ord.id.substring(0, 12)}</span>
                              <h4 className="text-sm font-black text-zinc-800 mt-1">Titular: {ord.customerName}</h4>
                              <p className="text-xs text-[#c59235] font-mono font-bold mt-0.5">Total: ${ord.total} MXN</p>
                            </div>
                            
                            {/* Colorful badge by order status */}
                            <span 
                              className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                ord.status === "pendiente" ? "bg-amber-100 text-amber-800 border border-amber-200" :
                                ord.status === "preparando" ? "bg-red-100 text-red-800 border border-red-200" :
                                ord.status === "listo" ? "bg-emerald-100 text-emerald-800 border border-emerald-200" :
                                ord.status === "entregado" ? "bg-zinc-100 text-zinc-650" :
                                "bg-zinc-100 text-zinc-500"
                              }`}
                            >
                              • {ord.status === "pendiente" ? "Recibido en cocina" :
                                 ord.status === "preparando" ? "Cocinando..." :
                                 ord.status === "listo" ? "Listo en Barra" :
                                 ord.status === "entregado" ? "Servido en Mesa" : "Cancelado"}
                            </span>
                          </div>

                          {/* Interactive stepper */}
                          <div className="grid grid-cols-4 gap-2 mb-4 text-center">
                            {(["pendiente", "preparando", "listo", "entregado"] as const).map((st, index) => {
                              const stepMap = { pendiente: 0, preparando: 1, listo: 2, entregado: 3 };
                              const activeIndex = stepMap[ord.status];
                              const isCompleted = stepMap[st] <= activeIndex;
                              const isCurrent = stepMap[st] === activeIndex;

                              return (
                                <div key={st} className="flex flex-col items-center">
                                  <div className={`w-6 h-6 rounded-full border flex items-center justify-center text-[10px] font-bold transition-all ${
                                    isCurrent ? "bg-[#dfb15b] border-[#dfb15b] text-zinc-950" :
                                    isCompleted ? "bg-[#EFF5F0] border-[#DEECE2] text-[#4D7253]" :
                                    "bg-zinc-50 border-zinc-200 text-zinc-300"
                                  }`}>
                                    {isCompleted ? "✓" : index + 1}
                                  </div>
                                  <span className={`text-[9px] mt-1.5 font-mono font-bold uppercase tracking-wider ${
                                    isCurrent ? "text-amber-700 font-black" :
                                    isCompleted ? "text-zinc-650" : "text-zinc-305"
                                  }`}>
                                    {st === "pendiente" ? "Recibido" : st === "preparando" ? "Cocción" : st === "listo" ? "Listo" : "Servido"}
                                  </span>
                                </div>
                              );
                            })}
                          </div>

                          {/* Items listing */}
                          <details className="mt-2 text-xs">
                            <summary className="text-[#c59235] hover:text-amber-600 font-bold cursor-pointer transition-colors py-1 outline-none font-mono text-[11px] block">
                              Ver desglose de la comanda
                            </summary>
                            <div className="mt-2 bg-[#fcfbf9] p-3.5 rounded-xl border border-[#efeae2]/55 flex flex-col gap-1.5 font-medium">
                              {ord.items.map((it, idx) => (
                                <div key={idx} className="flex justify-between items-center text-xs">
                                  <span className="text-zinc-650">
                                    <span className="font-bold text-[#c59235]">{it.quantity}x</span> {it.name}
                                  </span>
                                  <span className="text-zinc-500 font-mono">${it.price * it.quantity}</span>
                                </div>
                              ))}
                              {ord.notes && (
                                <div className="border-t border-[#efeae2] pt-1.5 text-[10px] text-zinc-400 font-mono italic">
                                  Instrucción: "{ord.notes}"
                                </div>
                              )}
                            </div>
                          </details>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* RIGHT COLUMN: The Client Shopping Cart */}
        <div className="lg:col-span-4 self-start">
          <div className="sticky top-24 bg-white p-6 rounded-3xl border border-[#efeae2] flex flex-col gap-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-[#f3ebde] pb-3">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#c59235]" />
                <h3 className="font-serif font-black text-lg text-zinc-900">Su Pedido</h3>
              </div>
              <span className="px-2.5 py-0.5 bg-[#FAF6EE] border border-[#f1e4ce] rounded-lg font-mono text-[10px] font-bold text-[#c59235]">
                {cart.reduce((v, i) => v + i.quantity, 0)} piezas
              </span>
            </div>

            {/* Cart Body */}
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-center text-zinc-400">
                <ShoppingBag className="w-10 h-10 stroke-[1.2] mb-3 opacity-30 text-[#dfb15b]" />
                <p className="text-xs font-mono font-bold uppercase tracking-wider">Orden Vacía</p>
                <p className="text-[11px] mt-1 max-w-[200px] leading-relaxed font-medium">
                  Agregue alimentos del menú para inocular su comanda digital Don Chuy.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3 max-h-[300px] overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.menuItemId} className="flex justify-between items-center gap-3 p-2 bg-[#fcfbf9] rounded-xl border border-zinc-100">
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-zinc-800 truncate">{item.name}</h4>
                      <span className="text-[10px] text-zinc-400 font-mono">${item.price} MXN</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.menuItemId, item.quantity - 1)}
                        className="p-1 rounded-lg bg-white border border-zinc-200 hover:text-[#c59235] hover:border-[#dfb15b] transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-black px-1 min-w-[14px] text-center text-zinc-700">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.menuItemId, item.quantity + 1)}
                        className="p-1 rounded-lg bg-white border border-zinc-200 hover:text-[#c59235] hover:border-[#dfb15b] transition-all"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Cart Options & Checkout Form */}
            {cart.length > 0 && (
              <form onSubmit={handlePlaceOrder} className="flex flex-col gap-4 border-t border-zinc-100 pt-4">
                {/* Mode Selector */}
                <div className="grid grid-cols-2 gap-2 bg-[#F3EDF2] border border-[#ebdbe2]/50 p-1 rounded-2xl">
                  <button
                    type="button"
                    onClick={() => setOrderType("llevar")}
                    className={`text-xs py-2 rounded-xl font-bold transition-all ${
                      orderType === "llevar" ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-800"
                    }`}
                  >
                    Para Llevar
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderType("mesa")}
                    className={`text-xs py-2 rounded-xl font-bold transition-all ${
                      orderType === "mesa" ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-800"
                    }`}
                  >
                    Comer Aquí
                  </button>
                </div>

                {/* Sub inputs */}
                <div className="flex flex-col gap-2.5">
                  <input
                    id="cart-customer-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Su nombre completo"
                    className="bg-[#faf8f5] focus:bg-white transition-all w-full px-3 py-2.5 border border-[#ebdbe2] rounded-xl text-xs outline-none focus:border-[#dfb15b]"
                  />

                  {orderType === "mesa" && (
                    <div className="flex items-center justify-between bg-[#FAF6EE] border border-[#f1e4ce] p-2 rounded-xl">
                      <span className="text-[10px] font-mono font-bold text-[#a6792a] uppercase">Número de Mesa:</span>
                      <select
                        id="cart-table-selector"
                        required
                        value={tableNumber}
                        onChange={(e) => setTableNumber(e.target.value)}
                        className="bg-white border border-[#f5ebdb] rounded-lg px-2 py-1 text-xs outline-none text-[#c59235] font-black"
                      >
                        <option value="">--</option>
                        <option value="1">Mesa #1 (2 Pers)</option>
                        <option value="2">Mesa #2 (4 Pers)</option>
                        <option value="4">Mesa #4 (6 Pers)</option>
                        <option value="5">Mesa #5 (2 Pers)</option>
                        <option value="6">Mesa #6 (8 Pers)</option>
                        <option value="7">Mesa #7 (4 Pers)</option>
                      </select>
                    </div>
                  )}

                  <input
                    type="text"
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    placeholder="Notas de cocina (sin picante, con limón...)"
                    className="bg-[#faf8f5] focus:bg-white transition-all w-full px-3 py-2 border border-[#ebdbe2] rounded-xl text-xs outline-none focus:border-[#dfb15b] italic"
                  />
                </div>

                {/* Totals Box in soft cream */}
                <div className="bg-[#FAF6EE] p-3.5 rounded-2xl border border-[#f1e4ce] flex flex-col gap-1.5 font-mono text-xs text-zinc-500 font-medium">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span className="text-zinc-700">${cartTotal} MXN</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Impuestos (IVA):</span>
                    <span className="text-[#4D7253]">Incluido</span>
                  </div>
                  <div className="flex justify-between font-black text-sm border-t border-[#f5ebdb]/70 pt-2 text-[#a6792a]">
                    <span>Total Neto:</span>
                    <span>${cartTotal} MXN</span>
                  </div>
                </div>

                <button
                  id="btn-submit-order"
                  type="submit"
                  disabled={isOrdering}
                  className="w-full py-3 bg-[#c59235] hover:bg-amber-600 text-white font-black rounded-xl text-xs transition-colors shadow-sm flex items-center justify-center gap-1"
                >
                  {isOrdering ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Procesando...
                    </>
                  ) : (
                    <>
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                      Enviar Comanda Directa
                    </>
                  )}
                </button>
              </form>
            )}

            {/* Micro receipt after placing order */}
            {orderSuccess && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 rounded-2xl bg-[#EFF5F0] border border-[#DEECE2] flex flex-col gap-1"
              >
                <div className="flex items-center gap-1.5 text-[#4D7253]">
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span className="text-xs font-bold uppercase tracking-wider font-mono">¡Recibido en Cocina!</span>
                </div>
                <p className="text-[11px] text-[#3d5b42] mt-1 font-medium">
                  Su comanda digital ha sido inyectada inmediatamente a la pantalla del Chef en cocina.
                </p>
                <button
                  onClick={() => setActiveTab("mis-pedidos")}
                  className="mt-2 text-[10px] text-[#4D7253] hover:text-[#3d5b42] underline font-bold text-left cursor-pointer flex items-center gap-0.5"
                >
                  Rastrear mi plato en vivo <ChevronRight className="w-3 h-3" />
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
