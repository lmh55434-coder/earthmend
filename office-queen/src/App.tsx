import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { BagProvider } from "./lib/bag";
import Collection from "./pages/Collection";
import Home from "./pages/Home";
import Product from "./pages/Product";

export default function App() {
  return (
    <BagProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path=":category" element={<Collection />} />
          <Route path=":category/:slug" element={<Product />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </BagProvider>
  );
}
