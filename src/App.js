import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layout/MainLayout";

import Collections from "./Pages/Collections/Collection";
import ShopNow from "./Pages/ShopNow/ShopNow";
import About from "./Pages/About";
import Diaries from "./Pages/Diaries";
import Admin from "./Pages/AdminLogin/AdminLogin";
import { Import } from "lucide-react";
import InventoryDashboard from "./Pages/InventoryDashboard/InventoryDashboard";
import AddProduct from "./Pages/InventoryDashboard/AddProduct";
import ManagerDashboard from "./Pages/ManagerDashboard/ManagerDashboard";
import ManagerLogin from "./Pages/ManagerDashboard/ManagerLogin";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<MainLayout />}>

          <Route index element={<Collections />} />
          <Route path="shop" element={<ShopNow />} />
          <Route path="about" element={<About />} />
          <Route path="diaries" element={<Diaries />} />
          <Route path="admin" element={<Admin />} />
          <Route path="inventory" element={<InventoryDashboard />} />
          <Route path="AddProduct" element={<AddProduct />} />
          <Route path="ManagerDashboard" element={<ManagerDashboard />} />
          <Route path="ManagerLogin" element={<ManagerLogin />} />
        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;