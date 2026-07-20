import React, { useState } from "react";
import { categories, galleryData } from "../../data/home/galleryData";

const GallerySection = () => {
  const [category, setCategory] = useState("Semua");
 const filteredData = category === "Semua" ? galleryData : galleryData.filter((item) => item.category === category)
  return (
    <section className="container py-16">
      {/* header */}
      <div className="flex flex-col gap-2 items-center text-center mb-8">
        <p className="text-base md:text-lg text-oceanBlue uppercase font-semibold tracking-widest">
          Gallery
        </p>

        <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-2">
          Momen & Aktivitas Nirwana Fishing
        </h2>

        <p className="text-sm md:text-base text-softGray leading-relaxed max-w-2xl">
          Jelajahi berbagai koleksi foto produk, suasana toko, hasil tangkapan,
          kegiatan komunitas, dan momen terbaik bersama Nirwana Fishing.
        </p>
      </div>
      {/* filter */}
      <div className="flex flex-wrap justify-center gap-4 mb-8 ">
        {categories.map((item) => (
          <button
            key={item.id}
            onClick={() => setCategory(item.category)}
            className={`flex items-center gap-2 py-2 px-4 font-medium border rounded-full ${category === item.category ? "border-oceanBlue bg-oceanBlue text-white" : " border-deepNavy/30 text-deepNavy hover:border-transparent hover:bg-oceanBlue hover:text-white"} transition-all`}
          >
            <item.icon className="w-5 h-5 md:w-6 md:h-6" />
            <p>{item.category}</p>
          </button>
        ))}
      </div>
      {/* gallery */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
        {filteredData.map((item) => (
          <div
            key={item.id}
            className="relative h-52 w-full rounded-lg overflow-hidden"
          >
            <img
              src={item.image}
              alt="gallery"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute flex items-center gap-2 bottom-4 left-4 z-30">
              <item.icon className="w-5 md:w-6 h-5 md:h-6 text-oceanBlue" />
              <p className="title-gallery relative text-sm md:text-base text-whiteSmoke font-medium capitalize">
                {item.title}
              </p>
            </div>
            <div className="absolute inset-0 bg-black/30" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default GallerySection;
