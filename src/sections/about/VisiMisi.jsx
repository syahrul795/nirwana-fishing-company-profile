import React from "react";
import { visiMisiData } from "../../data/about/visiMisiData";
import { Check, CircleCheckBig } from "lucide-react";

const VisiMisi = () => {
  const VisionIcon = visiMisiData.visi.icon;
  const MisionIcon = visiMisiData.misi.icon;
  return (
    <section className="container py-16">
      {/* header */}
      <div className="flex flex-col gap-2 items-center text-center mb-8">
        <p className="text-base md:text-lg text-oceanBlue uppercase font-semibold tracking-widest">
          Visi & Misi
        </p>
        <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-2">
          Arah dan Komitmen Kami
        </h2>
        <p className="text-sm md:text-base text-softGray leading-relaxed">
          Fondasi yang membimbing setiap langkah Nirwana Fishing dalam
          memberikan produk dan pelayanan terbaik.
        </p>
      </div>
      {/* content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* visi */}
        <div className="flex flex-col items-center md:items-start md:flex-row gap-4 shadow-sm shadow-oceanBlue p-4 rounded-md">
          <div className="w-fit bg-oceanBlue rounded-full p-2">
            <VisionIcon className="w-12 h-12 text-whiteSmoke" />
          </div>
          <div className="flex flex-col gap-2 text-center md:text-start">
            <h3 className="text-base md:text-lg font-bold uppercase">
              {visiMisiData.visi.title}
            </h3>
            <p className="text-sm md:text-base text-softGray">
              {visiMisiData.visi.desc}
            </p>
          </div>
        </div>
        {/* misi */}
        <div className="flex flex-col items-center md:items-start md:flex-row gap-4 shadow-sm shadow-oceanBlue p-4 rounded-md">
          <div className="flex items-center justify-center bg-oceanBlue w-15 h-15 rounded-full p-2">
            <MisionIcon className="w-12 h-12 text-whiteSmoke" />
          </div>
          <div className="flex flex-col gap-2 ">
            <h3 className="text-base md:text-lg font-bold uppercase text-center md:text-left">
              {visiMisiData.misi.title}
            </h3>
            {visiMisiData.misi.desc.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="bg-oceanBlue p-0.5 rounded-full">
                <Check className="w-4 h-4 text-whiteSmoke" />
                </div>
                <p className="text-sm md:text-base text-softGray">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisiMisi;
