import React, { useState } from "react";
import { communityBenefits, socialData } from "../../data/contact/socialData";
import { ArrowRight, Check, Users, Users2, UsersRound } from "lucide-react";

const SocialMedia = () => {
  const getButtonColor = (social) => {
    if (social === "Facebook") {
      return " from-transparent via-blue-950  to-blue-700 border-blue-800";
    } else if (social === "Instagram") {
      return "from-transprent via-orange-950 to-orange-700 border-orange-800";
    } else if (social === "YouTube") {
      return "from-transparent via-red-950  to-red-700 border-red-800";
    } else {
      return "from-trasnparent to-black border-black";
    }
  };
  return (
    <section className="container py-16">
      {/* header */}
      <div className="flex flex-col gap-2 items-center text-center mb-8">
        <p className="text-base md:text-lg text-oceanBlue uppercase font-semibold tracking-widest">
          Social Media
        </p>
        <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-2">
          Ikuti Kami di Media Social Media
        </h2>
        <p className="text-sm md:text-base text-softGray leading-relaxed">
          Dapatkan update terbaru, tips memancing, promo menarik, dan konten
          seru lainnya dari Nirwana Fishing.
        </p>
      </div>
      <div className="flex flex-col gap-4 md:gap-6">
        {/* social-media */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {socialData.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center text-center gap-2 bg-deepNavy text-whiteSmoke p-4 rounded-lg"
            >
              <img
                src={item.image}
                alt="social-media"
                loading="lazy"
                className="h-20 lg:h-24"
              />
              <h3 className="text-base md:text-lg font-semibold">
                {item.name}
              </h3>
              <h4 className="text-sm">{item.username}</h4>
              <p className="text-xs text-white/90">{item.description}</p>
              <button
                className={`btn-follow hover:opacity-70 mt-2 transition-colors ${getButtonColor(item.name)}`}
              >
                <p className="text-xs md:text-sm font-medium">Follow Us</p>
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
              </button>
            </div>
          ))}
        </div>
        {/* benefit */}
        <div className="flex flex-col md:flex-row  text-whiteSmoke bg-deepNavy rounded-lg overflow-hidden py-4">
          <div className="w-full md:w-1/2 flex items-start gap-4 pb-4 md:pb-0 px-4">
            <div className="p-2 border border-whiteSmoke shadow-sm shadow-whiteSmoke rounded-full">
              <Users className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm md:text-base font-semibold">
                Jadilah bagian dari komunitas angler Nirwana Fishing!
              </h3>
              <p className="text-xs md:text-sm text-whiteSmoke/80">
                Bergabung dan dapatkan berbagai manfaat menarik serta pengalaman
                memancing yang lebih seru.
              </p>
            </div>
          </div>
          <div className="w-full md:w-1/2 flex flex-col gap-4 pt-4 md:pt-0 px-4 max-md:border-t md:border-l">
              {communityBenefits.map((benefit, index) => (
            <div key={index} className="flex items-center gap-2 ">
              <div className="p-0.5 border border-oceanBlue rounded-full">
              <Check className="w-3 h-3 text-oceanBlue" />
              </div>
              <p className="text-xs md:text-sm font-medium">{benefit}</p>
            </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialMedia;
