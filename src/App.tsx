import { Home } from "./pages/Home"
import { Products } from "./pages/Explore_products"
import { Login } from "./pages/Login"
import { Layout } from "./components/Layout"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Signup } from "./pages/Signup"
import DashboardLayout from "./components/DashboardLayout"
import { Overview } from "./pages/dashboard/Overview"
import { MyProducts } from "./pages/dashboard/Products"
import { MyShop } from "./pages/dashboard/Shop"
import { Shops } from "./pages/Explore_shops"
import { CreateShop } from "./pages/create_shop"
import { CreateProduct } from "./pages/dashboard/create_product"
import { Settings } from "./pages/dashboard/settings"
import { Support } from "./pages/dashboard/Support"
import { Analytics } from "./pages/dashboard/Analytics"
import { Storefront } from "./pages/Storefront"

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="explore-products" element={<Products />} />
            <Route path="explore-shops" element={<Shops />} />
            <Route path="create-shop" element={<CreateShop />} />
          </Route>

          {/* independent routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="storefront" element={<Storefront />} />

          {/* dashboard routing */}
          <Route path="dashboard" element={<DashboardLayout />}>
            <Route index element={<Overview />} />
            <Route path="products" element={<MyProducts />} />
            <Route path="products/create" element={<CreateProduct />} />
            <Route path="shop" element={<MyShop />} />
            <Route path="settings" element={<Settings />} />
            <Route path="support" element={<Support />} />
            <Route path="analytics" element={<Analytics />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
