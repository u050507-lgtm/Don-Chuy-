/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { useRestaurant } from "../context/RestaurantContext";
import { UserRole } from "../types";
import { ChefHat, Wallet, Users, Utensils, Flame, Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface RoleCardProps {
  title: string;
  desc: string;
  roleType: UserRole;
  icon: React.ElementType;
  pastelColors: {
    bg: string;
    border: string;
    text: string;
    iconBg: string;
    darkenText: string;
  };
  onSelect: (role: UserRole) => void;
}

const RoleCard: React.FC<RoleCardProps> = ({ title, desc, roleType, icon: Icon, pastelColors, onSelect }) => {
  return (
    <motion.button
      id={`role-btn-${roleType}`}
      onClick={() => onSelect(roleType)}
      whileHover={{ y: -6, scale: 1.01, boxShadow: "0 10px 25px -5px rgba(197, 146, 53, 0.08)" }}
      whileTap={{ scale: 0.99 }}
      className={`text-left p-6 rounded-2xl border-2 ${pastelColors.bg} ${pastelColors.border} transition-all duration-300 relative group overflow-hidden`}
    >
      {/* Decorative luxury gradient spot on hover */}
      <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-br from-amber-500/10 to-transparent rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-550 pointer-events-none" />

      <div className="flex items-start gap-4">
        <div className={`p-4 rounded-xl ${pastelColors.iconBg} ${pastelColors.text} border-2 border-white/50 shadow-sm transition-transform duration-300 group-hover:scale-105`}>
          <Icon className="w-8 h-8 stroke-[1.8]" />
        </div>
        <div>
          <h3 className={`text-lg font-black font-serif ${pastelColors.darkenText} group-hover:text-[#C59235] transition-colors duration-200`}>
            {title}
          </h3>
          <p className="text-zinc-500 text-xs mt-2 leading-relaxed font-medium">
            {desc}
          </p>
        </div>
      </div>

      <div className={`mt-5 flex items-center gap-1.5 text-xs ${pastelColors.text} font-bold group-hover:translate-x-1.5 transition-transform`}>
        <span>Ingresar como {title}</span>
        <span>→</span>
      </div>
    </motion.button>
  );
};

export const RoleSelector: React.FC = () => {
  const { setRole } = useRestaurant();

  const rolesData = [
    {
      title: "Comensal / Cliente",
      desc: "Consulte nuestro exclusivo menú digital artesanal, realice reservas online al instante y haga sus pedidos para llevar.",
      roleType: "cliente" as UserRole,
      icon: Utensils,
      pastelColors: {
        bg: "bg-[#EFF5F0]", // sage green pastel
        border: "border-[#DEECE2]",
        text: "text-[#4D7253]",
        iconBg: "bg-white",
        darkenText: "text-[#3D5B42]",
      },
    },
    {
      title: "Personal de Mesa (Mesero)",
      desc: "Levante comandas interactivas directamente al chef, gestione mesas físicamente en tiempo real y optimice los tiempos de servicio.",
      roleType: "mesero" as UserRole,
      icon: Users,
      pastelColors: {
        bg: "bg-[#F0F6FA]", // sky blue pastel
        border: "border-[#DCE9F2]",
        text: "text-[#507E9B]",
        iconBg: "bg-white",
        darkenText: "text-[#3F627A]",
      },
    },
    {
      title: "Jefe de Cocina (Chef)",
      desc: "Administre el tablero de preparación y cocción, coordine relevos de comandas y actualice los estados al instante.",
      roleType: "chef" as UserRole,
      icon: ChefHat,
      pastelColors: {
        bg: "bg-[#FFF0F0]", // coral rose pastel
        border: "border-[#FFDFE1]",
        text: "text-[#C95C62]",
        iconBg: "bg-white",
        darkenText: "text-[#A24A4F]",
      },
    },
    {
      title: "Administrador / Cajero",
      desc: "Gestione las formas de pago de los comensales, controle la caja de ingresos y coordine las confirmaciones técnicas de reservas.",
      roleType: "cajero" as UserRole,
      icon: Wallet,
      pastelColors: {
        bg: "bg-[#FAF6EE]", // warm gold peach pastel
        border: "border-[#F1E4CE]",
        text: "text-[#C59235]",
        iconBg: "bg-white",
        darkenText: "text-[#9E7326]",
      },
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-zinc-800 flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden select-none">
      
      {/* Decorative Background Spotlights in elegant pastels */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-amber-500/5 blur-[100px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-500/5 blur-[100px] pointer-events-none animate-pulse" />

      {/* Linen canvas tiny dot alignment styling */}
      <div className="absolute inset-0 opacity-[0.4] bg-[radial-gradient(#E8E2D7_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-4xl flex flex-col items-center text-center mb-12 z-10"
      >
        <div className="flex items-center gap-2 px-3 py-1 bg-[#FAF6EE] border border-[#F1E4CE] rounded-full mb-6">
          <Sparkles className="w-4 h-4 text-[#C59235]" />
          <span className="text-[10px] text-[#A6792A] font-bold tracking-widest uppercase font-mono">Alta Gastronomía Mexicana</span>
        </div>

        {/* Elegant Logo Design */}
        <div className="flex flex-col items-center group">
          <div className="relative mb-3 flex items-center justify-center">
            <Flame className="w-14 h-14 text-[#C59235]" />
            <div className="absolute inset-x-0 -bottom-1 h-[2px] bg-gradient-to-r from-transparent via-[#C59235] to-transparent" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-serif font-black tracking-tight text-zinc-800">
            Don <span className="text-[#C59235]">Chuy</span>
          </h1>
          <p className="text-[11px] font-sans tracking-[0.3em] font-bold uppercase text-zinc-400 mt-2.5">
            Cocina Tradicional • Estilo • Innovación
          </p>
        </div>
        
        <p className="text-zinc-500 mt-6 max-w-md text-sm leading-relaxed font-medium">
          Bienvenido a nuestro portal digital interconectado. Seleccione el tipo de acceso que corresponda a su rol.
        </p>
      </motion.div>

      {/* Roles Grid */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 z-10"
      >
        {rolesData.map((r) => (
          <RoleCard
            key={r.roleType}
            title={r.title}
            desc={r.desc}
            roleType={r.roleType}
            icon={r.icon}
            pastelColors={r.pastelColors}
            onSelect={setRole}
          />
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-12 text-center text-[10px] text-zinc-400 font-mono font-bold z-10"
      >
        RESTAURANTE DON CHUY © {new Date().getFullYear()} • SISTEMA DE GESTIÓN GOURMET
      </motion.div>
    </div>
  );
};
