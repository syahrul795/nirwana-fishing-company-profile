import { Star } from 'lucide-react'
import React from 'react'

const Ratting = ({ratting}) => {
  return (
    <div className='flex items-center gap-1'>
        {[...Array(5)].map((_, index) => (
            <Star key={index}
             className={`w-4 h-4 md:w-5 md:h-5 ${index < ratting ? "fill-oceanBlue text-oceanBlue" : "text-softGray"}`}/>
        ))}
    </div>
  )
}

export default Ratting