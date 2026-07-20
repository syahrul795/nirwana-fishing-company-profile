import React from 'react'
import { uspData } from '../../data/home/uspData'

const Usp = () => {
  return (
    <section className='container py-16'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
            {uspData.map((item) => (
                <div key={item.id} className='p-4 shadow-sm hover:shadow-md shadow-skyBlue rounded-md hover:scale-105 hover:-translate-y-2 transition-all duration-300'>
                    <div className='flex flex-col gap-2 items-center'>
                        <item.icon strokeWidth={1} className='w-14 h-14 text-oceanBlue'/>
                        <h3 className='text-base md:text-lg uppercase font-bold'>{item.title}</h3>
                        <p className='text-sm md:text-base text-softGray text-center leading-relaxed'>{item.description}</p>
                    </div>
                </div>
            ))}
        </div>
    </section>
  )
}

export default Usp