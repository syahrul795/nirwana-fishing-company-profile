import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Locate,
  MapPin,
} from "lucide-react";
import React, { useState } from "react";
import { faqsData } from "../../data/contact/faqsData";

const InfoSupport = () => {
  const [activeFaq, setActiveFaq] = useState(0);
  const toogleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };
  return (
    <section className="container py-16">
      {/* header */}
      <div className="flex flex-col gap-2 items-center text-center mb-8">
        <p className="text-base md:text-lg text-oceanBlue uppercase font-semibold tracking-widest">
          Informasi kontak
        </p>
        <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-2">
          Kami siap membantu anda
        </h2>
        <p className="text-sm md:text-base text-softGray leading-relaxed">
          Hubungi kami melalui kontak yang tersedia atau kirim pesan langsung,
          tim kami akan merespon secepat mungkin.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* location */}
        <div className="bg-whiteSmoke/70 border border-softGray/20 p-4 shadow-lg rounded-md">
          <h3 className="title-infoSupport relative  text-base md:text-lg font-bold uppercase mb-4">
            Hubungi Kami
          </h3>
          <div className="bg-deepNavy rounded-md overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.115034633995!2d106.82902007499057!3d-6.248569293739832!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3cf8690e4e7%3A0xd82612cd6c062ae3!2sNirwana%20Fishing%20Shop!5e0!3m2!1sid!2sid!4v1780036703214!5m2!1sid!2sid"
              loading="lazy"
              className="w-full h-70"
            ></iframe>
            <div className="flex gap-4 p-4">
              <MapPin className="w-5 h-5 text-oceanBlue" />
              <div className="flex flex-col gap-2">
                <h4 className="text-xs md:text-sm font-bold text-whiteSmoke">
                  Nirwana Fishing Shop
                </h4>
                <p className="text-xs text-softGray">
                  Jl. Raya Bendungan Nirwana No. 88, <br /> Tegalsari, Tegal,
                  Jawa Tengah 52132, Indonesia
                </p>
                <div className="flex gap-4">
                  <a
                    href="https://maps.google.com/?q=Nirwana+Fishing+Shop"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-oceanBlue py-2 px-4 rounded-md"
                  >
                    <p className="text-xs md:text-sm text-whiteSmoke font-medium">
                      Buka di Google Maps
                    </p>
                  </a>
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=Nirwana+Fishing+Shop"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 border border-whiteSmoke py-2 px-4 rounded-md"
                  >
                    <p className="text-xs md:text-sm text-whiteSmoke font-medium">
                      Dapatkan Arah
                    </p>
                    <ArrowRight className="w-4 h-4 text-whiteSmoke mt-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* faq */}
        <div className="bg-whiteSmoke/70 border border-softGray/20 p-4 shadow-lg rounded-md">
          <h3 className="title-infoSupport relative  text-base md:text-lg font-bold uppercase mb-4">
            faq
          </h3>
          <div className="bg-deepNavy rounded-md">
            {faqsData.map((faq, index) => (
              <button
                key={index}
                onClick={() => toogleFaq(index)}
                className="flex flex-col w-full border-b border-whiteSmoke p-4 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-left text-xs md:text-sm text-whiteSmoke font-medium">
                    {faq.question}
                  </h4>
                  <div
                    className={`${activeFaq === index ? "-rotate-180" : "rotate-0"} transition-transform duration-300`}
                  >
                    <ChevronDown className="w-4 h-4 text-whiteSmoke" />
                  </div>
                </div>
                {activeFaq === index && (
                  <p className="text-left text-xs text-whiteSmoke/90">
                    {faq.answer}
                  </p>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfoSupport;
