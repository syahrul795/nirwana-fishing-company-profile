import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "../App";
import ScrollToTop from "../components/ScrollToTop";
import PageLoader from "../components/ui/PageLoader";

const Home = lazy(() => import("../pages/Home"));
const About = lazy(() => import("../pages/About"));
const Gallery = lazy(() => import("../pages/Gallery"));
const Contact = lazy(() => import("../pages/Contact"));
const Products = lazy(() => import("../pages/Products"));

const Index = () => {
  return (
    <BrowserRouter>
    <ScrollToTop/>
    <Suspense fallback={<PageLoader/>}>
        <Routes>
            <Route path='/' element={<App/>}>
                <Route index element={<Home/>}/>
                <Route path='about' element={<About/>}/>
                <Route path='products' element={<Products/>}/>
                <Route path='gallery' element={<Gallery/>}/>
                <Route path='contact' element={<Contact/>}/>
            </Route>
        </Routes>
        </Suspense>
    </BrowserRouter>
  )
}

export default Index