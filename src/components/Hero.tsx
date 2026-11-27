import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import headerBanner from "@/assets/header-banner.jpg";

const WHATSAPP_NUMBER = "5356441571";
const WHATSAPP_MESSAGE = "¡Hola! Me interesa conocer más sobre los productos de Lunail Nail Shop.";

const Hero = () => {
  const openWhatsApp = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
    window.open(url, "_blank");
  };

  return (
    <section className="relative overflow-hidden">
      {/* Banner Image - Responsive */}
      <div className="relative w-full h-[200px] sm:h-[280px] md:h-[350px] lg:h-[420px] xl:h-[500px]">
        <img
          src={headerBanner}
          alt="Lunail Nail Shop - Productos profesionales para uñas"
          className="w-full h-full object-cover object-center"
        />
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
      </div>
      
      {/* WhatsApp CTA - Bottom right */}
      <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 z-10 animate-fade-in">
        <Button 
          onClick={openWhatsApp}
          className="group bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg flex items-center gap-2 text-sm md:text-base px-4 py-2 md:px-5 md:py-3 animate-glow-pulse"
        >
          <MessageCircle className="w-4 h-4 md:w-5 md:h-5" />
          <span className="hidden sm:inline">¿Dudas? Escríbenos</span>
          <span className="sm:hidden">Contáctanos</span>
        </Button>
      </div>
    </section>
  );
};

export default Hero;
