import React from 'react'
import { aboutData } from '../../data/home/aboutData'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const About = () => {
  return (
    <section className='container py-16 pt-32'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-10'>
            {/* left */}
            <div className='flex flex-col gap-2 order-2 lg:order-1'>
                <p className='text-xs md:text-sm text-oceanBlue uppercase tracking-widest font-semibold'>{aboutData.subtitle}</p>
                <h2 className='text-4xl md:text-5xl font-bold uppercase tracking-wider'>{aboutData.title}</h2>
                <div className='w-14 h-1 bg-oceanBlue my-2 rounded-full'/>
                <p className='text-sm md:text-base text-softGray leading-relaxed whitespace-pre-line'>{aboutData.description}</p>
                <button className='buttonDetail'><Link to="/about"> {aboutData.buttonText} </Link><ArrowRight className='w-5 h-5 mt-0.5'/></button>
            </div>
            {/* right */}
            <div className='order-1 lg:order-2'>
                <img src={aboutData.image} alt={aboutData.subtitle} loading='lazy' className='rounded-md'/>
            </div>
        </div>
    </section>
  )
}

export default About