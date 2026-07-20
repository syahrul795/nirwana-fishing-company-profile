import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { brandData } from "../../data/home/brandData";
import "swiper/css"
import "swiper/css/pagination"
import { Autoplay, Pagination } from "swiper/modules";

const Brand = () => {
  return (
    <section className="container py-16">
      <div className="flex flex-col gap-2 items-center mb-8 text-center">
        <p className="text-base md:text-lg uppercase text-oceanBlue tracking-widest font-semibold">
          Brand Partner
        </p>
        <h2 className="text-4xl md:text-5xl font-bold uppercas">
          Brand Terpercaya
        </h2>
        <p className="text-sm md:text-base text-softGray leading-relaxed">
          Kami bekerja sama dengan berbagai brand perlengkapan memancing
          berkualitas dunia.
        </p>
      </div>
      <div>
        <Swiper
            spaceBetween={16}
            slidesPerView={1}
            modules={[Pagination,Autoplay]}
            pagination={{el: ".brandPagination", clickable: true}}
            grabCursor={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false
            }}
            breakpoints={{
                450: {slidesPerView: 2},
                768: {slidesPerView: 3},
                1020: {slidesPerView: 4},
                1140: {slidesPerView: 5},
            }}
        >
            {brandData.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="bg-whiteSmoke border border-oceanBlue/30 p-4 shadow-md rounded-md ">
            <img src={item.image} alt="brand" loading="lazy" className="w-full h-full" />
            </div>
          </SwiperSlide>
          ))}
        </Swiper>
        <div className="brandPagination"/>
      </div>
    </section>
  );
};

export default Brand;
