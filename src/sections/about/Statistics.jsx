import React from "react";
import { statisticsData } from "../../data/about/statisticsData";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

const Statistics = () => {
  return (
    <section className="container  py-16">
      <Swiper
        spaceBetween={16}
        slidesPerView={1}
        modules={[Autoplay]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          580: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1040: { slidesPerView: 4 },
        }}
      >
        {statisticsData.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="flex items-center justify-center gap-4 ">
              <item.icon className="w-15 h-15 text-oceanBlue" />
              <div>
                <h3 className="text-3xl font-bold text-oceanBlue">
                  {item.number}
                </h3>
                <p className="text-lg text-whiteSmoke">
                  {item.title}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Statistics;
