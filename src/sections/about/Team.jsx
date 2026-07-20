import React from "react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { testimonialData } from "../../data/home/testimonialData";
import Ratting from "../../components/ui/Ratting";
import { Quote } from "lucide-react";
import { teamData } from "../../data/about/teamData";


const Team = () => {
  return (
    <section className="container py-16">
      {/* header */}
      <div className="flex flex-col gap-2 items-center text-center mb-8">
        <p className="text-base md:text-lg text-oceanBlue uppercase font-semibold tracking-widest">
          Our Team
        </p>
        <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tighter mb-2">
          Tim profesional di balik Nirwana Fishing
        </h2>
        <p className="text-sm md:text-base text-softGray leading-relaxed">
          Tim kami siap membantu memberikan pelayanan terbaik dan pengalaman
          memancing yang lebih menyenangkan.
        </p>
      </div>
      {/* gallery */}
      <div>
        <Swiper
          spaceBetween={16}
          slidesPerView={1}
          modules={[Pagination, Autoplay]}
          pagination={{ el: ".teamPagination", clickable: true }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            540: { slidesPerView: 2 },
            864: { slidesPerView: 3 },
            1040: { slidesPerView: 4 },
          }}
          className="md:cursor-pointer md:active:cursor-pointer cursor-grab active:cursor-grabbing"
        >
          {teamData.map((item) => (
            <SwiperSlide key={item.id} className="p-0.5">
              <div className="bg-whiteSmoke shadow-xl rounded-md overflow-hidden">
                <div className="flex flex-col gap-2">
                  <img
                    src={item.image}
                    alt="crew"
                    loading="lazy"
                    className="h-72 w-full object-cover"
                  />
                  <div className="flex flex-col gap-2 items-center p-4 text-center ">
                    <div className="w-3/4 border-b border-softGray pb-2">
                      <h4 className="text-lg md:text-xl font-bold">
                        {item.name}
                      </h4>
                      <p className="text-sm md:text-base text-oceanBlue font-medium ">
                        {item.position}
                      </p>
                    </div>
                    <p className="text-softGray text-sm md:text-base line-clamp-3">{item.description}</p>
                    <div className="flex items-center gap-4 mt-2">
                        <div className="rounded-full bg-oceanBlue/20">
                            <img src="/images/instagram.webp" alt="instagram" loading="lazy" className="h-7 md:h-8" />
                        </div>
                        <div className="rounded-full bg-oceanBlue/20">
                            <img src="/images/facebook.webp" alt="facebook" loading="lazy" className="h-7 md:h-8" />
                        </div>
                        <div className="rounded-full bg-oceanBlue/20">
                            <img src="/images/youtube.webp" alt="youtube" loading="lazy" className="h-7 md:h-8" />
                        </div>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="teamPagination" />
      </div>
    </section>
  );
};

export default Team;
