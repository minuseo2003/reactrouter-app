//CartApp.jsx : React Roouting 설정. 메인컴포넌트

import { BrowserRouter, Routes, Route } from "react-router-dom"
import Main from "./Main";
import Home from "./Home";
import Product from "./Product";
import ProductDetail from "./ProductDetail";
import { CartProvider } from "./CartContext";
export default function CartApp() {
    return (
        <BrowserRouter>
        <CartProvider>
            <Route>
                <Route path='/' element = {<Main />}>
                    <Route path="/" element={<Home/>} />
                    <Route path="/products" element={<Product />} />
                    <Route path="products/:id" element={<ProductDetail />} />
                </Route>
            </Route>
            </CartProvider>
        </BrowserRouter>
    )
}