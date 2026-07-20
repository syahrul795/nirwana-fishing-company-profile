import React from 'react'
import { Autoplay, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import "swiper/css"
import "swiper/css/pagination"
import { testimonialData } from '../../data/home/testimonialData'
import Ratting from '../../components/ui/Ratting'
import { Quote } from 'lucide-react'

const Testimonial = () => {
  return (
    <section className="container py-16">
      {/* header */}
      <div className="flex flex-col gap-2 items-center text-center mb-8">
        <p className="text-base md:text-lg text-oceanBlue uppercase font-semibold tracking-widest">
          Testimoni
        </p>
        <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-2">
          Apa kata mereka?
        </h2>
        <p className="text-sm md:text-base text-softGray leading-relaxed">
        Pengalaman nyata dari pelangan kami yang telah merasakan kualitas produk dan layanan dari Nirwana Fishing.
        </p>
      </div>
        {/* gallery */}
        <div className=''>
        <Swiper
            spaceBetween={16}
            slidesPerView={1}
            modules={[Pagination, Autoplay]}  
            pagination={{el: ".testimoniPagination", clickable: true}}
            autoplay={{
                delay: 3000,
                disableOnInteraction: false
            }}
            breakpoints={{
                
                768: {slidesPerView: 2},
                1040: {slidesPerView: 3},
            }}
            className="md:cursor-pointer md:active:cursor-pointer cursor-grab active:cursor-grabbing"
        >
            {testimonialData.map((item) => (
          <SwiperSlide key={item.id} className='px-0.5'>
           <div className='flex flex-col gap-2 border border-oceanBlue/40 shadow-sm rounded-md p-4'>
            <div className='flex items-center justify-between'>
                <Ratting ratting={5}/>
                <Quote className='w-9 h-9 md:w-10 md:h-10 text-transparent fill-oceanBlue/40'/>
            </div>
            <div className='border-b-2 border-oceanBlue/20 pb-6'>
            <p className='text-sm md:text-base text-deepNavy/90 line-clamp-3'>{item.description}</p>
            </div>
            <div className='flex items-center gap-4 pt-4'>
                <img src={item.image} alt="profile" loading='lazy' className='w-15 h-15 rounded-full' />
                <div>
                    <h4 className='text-sm md:text-base font-bold'>{item.name}</h4>
                    <p className='text-xs md:text-sm font-medium text-softGray'>{item.role}</p>
                </div>
            </div>
           </div>
          </SwiperSlide>
          ))}
        </Swiper>
        <div className="testimoniPagination"/>
      </div>
    </section>
  )
}

export default Testimonial