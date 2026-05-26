/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem } from "../types";

export const MENU_ITEMS: MenuItem[] = [
  // ENTRADAS
  {
    id: "e1",
    name: "Tacos de Ribeye en Costra",
    description: "Tres tacos de exquisito Ribeye premium sobre costra de queso manchego crujiente, tortilla de maíz hecha a mano y aguacate fresco.",
    price: 185,
    category: "Entradas",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80",
    prepTime: 8,
    popular: true
  },
  {
    id: "e2",
    name: "Guacamole Don Chuy con Chicharrón",
    description: "Aguacate machacado al momento, pico de gallo selecto, granos de granada, coronado con chicharrón de cerdo crujiente de la casa.",
    price: 125,
    category: "Entradas",
    image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=500&q=80",
    prepTime: 5,
    popular: true,
    vegan: false
  },
  {
    id: "e3",
    name: "Esquites Trufados",
    description: "Granos de elote tierno salteados con epazote y mantequilla de trufa, mayonesa casera de chile habanero y queso cotija añejo.",
    price: 95,
    category: "Entradas",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=500&q=80",
    prepTime: 6
  },

  // ESPECIALIDADES
  {
    id: "esp1",
    name: "Mole Imperial del Patrón",
    description: "Receta ancestral con más de 32 ingredientes tradicionales canónicos, servido sobre pechuga de pollo tierna, ajonjolí tostado y arroz rojo.",
    price: 260,
    category: "Especialidades",
    image: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&w=500&q=80",
    prepTime: 15,
    popular: true,
    spicy: true
  },
  {
    id: "esp2",
    name: "Cochinita Pibil en Hoja de Plátano",
    description: "Cerdo marinado en achiote natural y naranja agria, cocido a fuego lento en hoja de plátano, acompañado de cebollitas encurtidas con habanero.",
    price: 210,
    category: "Especialidades",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80",
    prepTime: 12,
    spicy: true
  },
  {
    id: "esp3",
    name: "Chiles en Nogada de la Casa",
    description: "Chile poblano relleno de carne molida de res y cerdo selecta picada a cuchillo, frutas de estación, bañado en nogada de nuez de Castilla fresca y granada.",
    price: 295,
    category: "Especialidades",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=500&q=80",
    prepTime: 14,
    popular: true
  },
  {
    id: "esp4",
    name: "Corte Tomahawk Ahumado (Porción Individual)",
    description: "Corte premium premium sellado al carbón de mezquite, bañado en salsa borracha demi-glace y acompañado de papas cambray al romero.",
    price: 490,
    category: "Especialidades",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=500&q=80",
    prepTime: 18
  },

  // BEBIDAS
  {
    id: "b1",
    name: "Margarita de Mezcal e Hibiscus",
    description: "Mezcal artesanal espadín, infusión concentrada de flor de Jamaica silvestre, licor de naranja, escarchado con sal de gusano casera.",
    price: 135,
    category: "Bebidas",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=500&q=80",
    prepTime: 3,
    popular: true
  },
  {
    id: "b2",
    name: "Agua de Horchata Imperial con Nueces",
    description: "Tradicional agua de horchata artesanal con canela de Ceilán, melón picado fina, nuez pecana troceada y un toque de crema de coco.",
    price: 65,
    category: "Bebidas",
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=500&q=80",
    prepTime: 2,
    vegan: true
  },
  {
    id: "b3",
    name: "Tequila Sunset Don Chuy",
    description: "Tequila reposado selecto, jugo natural de naranja tierna exprimida, jarabe de granadina artesanal y guarnición de cereza marrasquino.",
    price: 145,
    category: "Bebidas",
    image: "https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=500&q=80",
    prepTime: 3
  },

  // POSTRES
  {
    id: "p1",
    name: "Churros de la Alameda con Cajeta",
    description: "Churros tradicionales dorados elaborados al momento, azúcar refinada con canela fina molida, acompañados de dip caliente de cajeta de Celaya.",
    price: 90,
    category: "Postres",
    image: "https://images.unsplash.com/photo-1581333100576-b73b0ec2526b?auto=format&fit=crop&w=500&q=80",
    prepTime: 5,
    popular: true
  },
  {
    id: "p2",
    name: "Flan de Queso con Tequila y Cajeta",
    description: "Suave flan casero cremoso de queso de cabra adicionado con esencia ahumada de tequila reposado selecto y caramelo dorado cristalino.",
    price: 110,
    category: "Postres",
    image: "https://images.unsplash.com/photo-1528458909336-e7a09fed0a69?auto=format&fit=crop&w=500&q=80",
    prepTime: 4
  },

  // COMBOS RÁPIDOS (Velocidad de Pedido!)
  {
    id: "comb1",
    name: "Combo Ejecutivo Express",
    description: "Tacos de Ribeye + Esquites Trufados + Agua de Horchata Imperial. ¡Ahorra un 15% y listo en menos de 10 minutos!",
    price: 310,
    category: "Combos Rápidos",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80",
    prepTime: 10,
    popular: true
  },
  {
    id: "comb2",
    name: "Experiencia Gourmet 'Don Chuy'",
    description: "Guacamole Completo + Mole Imperial + Churros Alameda + Copa de Tequila Sunset. Perfecto para probar lo más premium.",
    price: 520,
    category: "Combos Rápidos",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80",
    prepTime: 15,
    popular: true
  }
];
