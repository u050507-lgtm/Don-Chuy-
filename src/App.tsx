/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { RestaurantProvider, useRestaurant } from "./context/RestaurantContext";
import { RoleSelector } from "./components/RoleSelector";
import { ClienteDashboard } from "./components/ClienteDashboard";
import { ChefDashboard } from "./components/ChefDashboard";
import { CajeroDashboard } from "./components/CajeroDashboard";
import { MeseroDashboard } from "./components/MeseroDashboard";

function RestaurantAppContent() {
  const { role } = useRestaurant();

  switch (role) {
    case "cliente":
      return <ClienteDashboard />;
    case "chef":
      return <ChefDashboard />;
    case "cajero":
      return <CajeroDashboard />;
    case "mesero":
      return <MeseroDashboard />;
    default:
      return <RoleSelector />;
  }
}

export default function App() {
  return (
    <RestaurantProvider>
      <RestaurantAppContent />
    </RestaurantProvider>
  );
}
