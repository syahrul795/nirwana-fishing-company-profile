import React from "react";
import Hero from "../sections/home/Hero";
import About from "../sections/home/About";
import Usp from "../sections/home/Usp";
import Products from "../sections/home/Products";
import Brand from "../sections/home/Brand";
import Gallery from "../sections/home/Gallery";
import Testimonial from "../sections/home/Testimonial";
import Contact from "../sections/home/Contact";

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Usp />
      <Products />
      <Brand />
      <Gallery />
      <Testimonial />
      <Contact/>
    </>
  );
};

export default Home;
