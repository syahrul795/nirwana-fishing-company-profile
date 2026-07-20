import React from 'react'
import { heroData } from '../../data/about/heroData'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
     <section
            style={{
              background: `url(${heroData.backgroundImage})`,
              backgroundSize: "cover",
              backgroundPosition: "right",
            }}
            className="relative h-screen"
          >
            {/* overlay */}
            <div className="absolute inset-0 bg-black/50" />
            {/* content */}
            <div className="container">
              <div className="relative max-w-2xl select-text z-10">
                <div className="flex flex-col gap-2 justify-center h-screen">
                  <p className="text-sm md:text-base text-oceanBlue font-semibold uppercase tracking-[5px]">
                    {heroData.subtitle}
                  </p>
                  <h1 className="text-4xl md:text-5xl text-whiteSmoke font-bold leading-tight mb-2 md:mb-4">
                    {heroData.title.first}{" "}
                    <span className="text-oceanBlue">
                      {heroData.title.highlight}
                    </span>
                  </h1>
                  <p className="text-lg md:text-xl text-softGray leading-relaxed mb-4 md:mb-6">
                    {heroData.description}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <button className="buttonFirst">
                      <Link to="/gallery">{heroData.buttons.first}</Link>
                    </button>
                    <button className="buttonSecond">
                      <Link to="/contact">{heroData.buttons.second}</Link>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
  )
}

export default Hero