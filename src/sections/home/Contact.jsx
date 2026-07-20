import React from "react";
import { contactData } from "../../data/home/contactData";
import Hero from "./Hero";
import { MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section className="container py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {/* left */}
        <div className="flex flex-col gap-2 h-full">
          <p className="text-base md:text-lg uppercase text-oceanBlue tracking-widest font-semibold">
            Contact
          </p>
          <h2 className="title-contact relative text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-4">
            Hubungi Kami
          </h2>
          <p className="text-sm md:text-base text-softGray leading-relaxed">
            Kami siap bekerja sama dan menjawab kebutuhan Anda. Jangan ragu
            untuk menghubungi Nirwana Fishing.
          </p>
          <div className="flex flex-col gap-6">
            {contactData.map((item) => (
              <div key={item.id} className="flex items-start gap-8">
                <div className="flex items-center justify-center border-r bg-deepNavy w-12 h-12 rounded-full">
                  <item.icon className="w-6 h-6 text-whiteSmoke " />
                </div>
                <div className="relative desc-contact">
                  <h3 className="text-sm md:text-base font-bold uppercase">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-base whitespace-pre-line">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* right */}
        <div className="flex flex-col gap-4 h-full">
          <img
            src="/images/hero.jpg"
            alt="contact-image"
            loading="lazy"
            className="flex-1 object-cover rounded-md"
          />
          <div className="relative rounded-md overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.115034633995!2d106.82902007499057!3d-6.248569293739832!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3cf8690e4e7%3A0xd82612cd6c062ae3!2sNirwana%20Fishing%20Shop!5e0!3m2!1sid!2sid!4v1779888302120!5m2!1sid!2sid"
              allowFullScreen
              loading="lazy" className="w-full"
            ></iframe>
            <div className="absolute inset-0 flex items-center pointer-events-none bg-linear-to-r from-deepNavy via-deepNavy/60 to-transparent p-2">
              <MapPin strokeWidth={1.4} className="w-16 h-16 text-oceanBlue" />
              <div>
                <h4 className="text-sm md:text-base font-bold text-oceanBlue uppercase">
                  Lokasi Kami
                </h4>
                <p className="text-xs md:text-sm text-whiteSmoke">
                  Temukan Kami di peta
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
