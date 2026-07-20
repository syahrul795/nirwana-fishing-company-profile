import React from "react";
import Hero from "../sections/about/Hero";
import AboutSection from "../sections/about/AboutSection";
import VisiMisi from "../sections/about/VisiMisi";
import Usp from "../sections/home/Usp";
import Statistics from "../sections/about/Statistics";
import Brand from "../sections/home/Brand";
import Testimonial from "../sections/home/Testimonial";
import Team from "../sections/about/Team";

const About = () => {
  return (
    <>
      <Hero />
      <AboutSection/>
      <VisiMisi/>
      <Usp/>
      <div className="bg-deepNavy">
      <Statistics/>
      </div>
      <Team/>
      <Brand/>
      <Testimonial/>
    </>
  );
};

export default About;
