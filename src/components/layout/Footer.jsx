import React from "react";
import { footerData } from "../../data/footer/footerData";
import { ChevronRight, Fish, FishSymbol } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-deepNavy pt-16 pb-4">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 justify-between gap-6">
          {/* about */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-4">
              <img src="/icon/favicon.png" alt="icon" className="w-20 h-20" />
              <p className="text-xl md:text-2xl font-bold text-whiteSmoke uppercase">Nirwana <br /><span className="text-oceanBlue">Fishing</span></p>
            </div>
            <p className="text-sm md:text-base text-whiteSmoke">{footerData.description}</p>
            <div className="flex items-center gap-4">
                {footerData.socials.map((item) => (
                    <button key={item.id} className="bg-whiteSmoke border border-oceanBlue rounded-full overflow-hidden mt-6">
                        <img src={item.image} alt="icon" className="w-8 h-8" />
                    </button>
                ))}
            </div>
          </div>
          {/* menu */}
          <div>
            <h3 className="title-footer relative text-base md:text-lg font-bold text-oceanBlue uppercase mb-10">Menu</h3>
            <div className="flex flex-col gap-4">
                {footerData.menus.map((item) => (
                <button key={item.id} className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-oceanBlue"/>
                    <Link to={item.path}><p className="text-sm md:text-base text-whiteSmoke">{item.title}</p></Link>
                </button>
                ))}
            </div>
          </div>
          {/* products */}
          <div>
            <h3 className="title-footer relative text-base md:text-lg font-bold text-oceanBlue uppercase mb-10">Produk Kami</h3>
            <div className="flex flex-col gap-4">
                {footerData.products.map((item) => (
                <button key={item.id} className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-oceanBlue"/>
                    <Link to={item.path}><p className="text-sm md:text-base text-whiteSmoke">{item.title}</p></Link>
                </button>
                ))}
            </div>
          </div>
          {/* contact */}
          <div>
            <h3 className="title-footer relative text-base md:text-lg font-bold text-oceanBlue uppercase mb-10">Produk Kami</h3>
            <div className="flex flex-col gap-6">
                {footerData.contacts.map((item) => (
                <div key={item.id} className="flex items-start gap-4">
                    <div  className="flex items-center justify-center border border-oceanBlue w-10 h-10 rounded-full">
                    <item.icon className="w-5 h-5 md:w-6 md:h-6 text-whiteSmoke"/>
                    </div>
                    <div>
                    <h4 className="text-xs md:text-sm uppercase font-bold text-oceanBlue">{item.title}</h4>
                    <p className="text-xs md:text-sm text-whiteSmoke whitespace-pre-line">{item.value}</p>
                    </div>
                </div>
                ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col xl:flex-row items-center justify-between gap-2 mt-10">
            <p className="text-xs md:text-sm text-whiteSmoke order-3 xl:order-1">&copy;{new Date().getFullYear()} Nirwana Fishing. All Rights Reserved.</p>
            <div className="logo-footer relative order-1 xl:order-2">
               <img src="/icon/favicon.png" alt="icon" className="w-8 h-8 md:w-9 md:h-9" />
            </div>
            <p className="text-xs md:text-sm text-whiteSmoke capitalize order-2 xl:order-3">Solusi perlengkapan <span className="text-oceanBlue">memancing</span> anda</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
