import React from 'react'
import { Autoplay, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import { galleryData } from '../../data/home/galleryData'
import "swiper/css"
import "swiper/css/pagination"
import { ArrowRight, Eye } from 'lucide-react'
import { Link } from 'react-router-dom'

const Gallery = () => {
  return (
    <section className="container py-16">
      {/* header */}
      <div className="flex flex-col gap-2 items-center text-center mb-8">
        <p className="text-base md:text-lg text-oceanBlue uppercase font-semibold tracking-widest">
          Gallery
        </p>
        <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-2">
          Momen Memancing
        </h2>
        <p className="text-sm md:text-base text-softGray leading-relaxed">
        Kumpulan momen terbaik saat memancing, hasil tangkapan, dan perlengkapan pilihan dari Nirwana Fishing.
        </p>
      </div>
        {/* gallery */}
        <div>
        <Swiper
            spaceBetween={10}
            slidesPerView={1}
            modules={[Pagination, Autoplay]}  
            pagination={{el: ".galleryPagination", clickable: true}}
            autoplay= {{
              delay: 3000,
              disableOnInteraction: false
            }}
            breakpoints={{
                450: {slidesPerView: 2},
                768: {slidesPerView: 3},
                1020: {slidesPerView: 4},
            }}
            className="md:cursor-pointer md:active:cursor-pointer cursor-grab active:cursor-grabbing"
        >
            {galleryData.slice(0, 4).map((item) => (
          <SwiperSlide key={item.id}>
            <div className="relative flex items-end bg-whiteSmoke shadow-sm h-52 rounded-md overflow-hidden ">
            <img src={item.image} alt="brand" loading='lazy' className="w-full h-full object-cover" />
            <div className='absolute flex items-center gap-2 bottom-4 left-4 z-30'>
                <item.icon className='w-5 md:w-6 h-5 md:h-6 text-oceanBlue'/>
                <p className='title-gallery relative text-sm md:text-base text-whiteSmoke font-medium capitalize'>{item.title}</p>
            </div>
            <div className='absolute inset-0 bg-black/30'/>
            </div>
          </SwiperSlide>
          ))}
        </Swiper>
        <div className="galleryPagination"/>
      </div>
       <div className="flex justify-center mt-10">
        <button className="flex items-center gap-3 py-2 px-4 rounded-lg bg-deepNavy hover:bg-deepNavy/90 text-whiteSmoke transition"><Eye className="w-5 h-5"/><Link to="/gallery" className="text-sm md:text-base font-medium uppercase">Lihat lebih banyak</Link><ArrowRight className="w-5 h-5 mt-1"/></button>
      </div>
    </section>
  )
}

export default Gallery