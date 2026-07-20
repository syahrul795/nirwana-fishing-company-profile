import React, { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import {
  Anchor,
  ArrowRight,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Fish,
  Package,
  RotateCw,
  ShoppingBag,
  Sparkles,
  Waves,
  FishingRod
} from "lucide-react";
import { Link } from "react-router-dom";



const icons = {
  Fish,
  CircleDot,
  ShoppingBag,
  FishingRod,
  Briefcase,
  Anchor,
  Package,
};

const Products = () => {
  const [products, setProducts] = useState([]);
  const prevRef = useRef(null)
  const nextRef = useRef(null)

  useEffect(() => {
    const getProductsData = async () => {
      const respons = await fetch("/data/productsData.json");
      const data = await respons.json();
      setProducts(data);
    };

    getProductsData();
  }, []);
  return (
    <section className="container py-16">
      {/* header */}
      <div className="flex flex-col gap-2 items-center text-center mb-8">
        <p className="text-base md:text-lg text-oceanBlue uppercase font-semibold tracking-widest">
          Produk Kami
        </p>
        <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-2">
          Perlenkapan mancing berkualitas
        </h2>
        <p className="text-sm md:text-base text-softGray leading-relaxed">
          Nirwana Fishing menyediakan berbagai perlengkapan memancing <br />
          pilihan untuk memenuhi kebutuhan pemancing pemula hingga profesional.
        </p>
      </div>
      <div className="relative mx-8 lg:mx-0">
        {/* button custom */}
        <button ref={prevRef} className="absolute lg:hidden top-1/2 left-0 -translate-y-1/2 -translate-x-full "><ChevronLeft  strokeWidth={1.8} className="w-15 h-15 text-deepNavy"/></button>
        <button ref={nextRef} className="absolute lg:hidden top-1/2 right-0 -translate-y-1/2 translate-x-full"><ChevronRight  strokeWidth={1.8} className="w-15 h-15 text-deepNavy"/></button>
        {/* swiper */}
        <Swiper
        modules={[Navigation,Autoplay]}
          spaceBetween={24}
          slidesPerView={1.15}
          autoplay={{delay: 3000, disableOnInteraction: false}}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          breakpoints={{
            542: { slidesPerView: 2.15 },
            768: { slidesPerView: 3.15 },
            1024: { slidesPerView: 4 },
          }}
          className="cursor-grab active:cursor-grabbing md:cursor-pointer md:active:cursor-pointer"
        >
          {products.slice(0, 4).map((item) => {
            const Icon = icons[item.icon];
            return (
              <SwiperSlide key={item.id}>
                <div className="border border-slate-300 shadow-sm rounded-lg p-1.5">
                  <div className="bg-deepNavy/20 rounded-md">
                    <img src={item.image} alt={item.title} loading="lazy" className="h-48 w-full object-contain" />
                  </div>
                  <div className="relative flex flex-col h-full gap-1 items-center text-center p-4">
                    <h4 className="text-sm md:text-base uppercase text-oceanBlue font-medium mt-4">{item.category}</h4>
                    <h3 className="text-base md:text-lg font-bold line-clamp-1">
                      {item.title}
                    </h3>
                    <p className=" text-sm md:text-base text-softGray leading-relaxed line-clamp-1">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-center absolute top-0 -translate-y-1/2 w-15 h-15 bg-deepNavy border-2 border-whiteSmoke rounded-full ">
                      <Icon className="w-6 h-6 text-whiteSmoke" />
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
      <div className="flex justify-center mt-10">
        <button className="flex items-center gap-3 py-2 px-4 rounded-lg bg-deepNavy hover:bg-deepNavy/90 text-whiteSmoke transition"><ShoppingBag className="w-5 h-5"/><Link to="/products" className="text-sm md:text-base font-medium uppercase">Lihat Semua Produk</Link><ArrowRight className="w-5 h-5 mt-1"/></button>
      </div>
    </section>
  );
};

export default Products;
