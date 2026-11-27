import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";
import logoLunail from "@/assets/logo-lunail.jpeg";

const Footer = () => {
  return (
    <footer id="contacto" className="bg-foreground text-background py-10 md:py-16">
      <div className="container mx-auto px-4 md:px-0">
        {/* Google Map */}
        <div className="mb-8 md:mb-12">
          <h4 className="font-display font-semibold text-base md:text-lg mb-3 md:mb-4 text-center">Nuestra Ubicación</h4>
          <div className="rounded-xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d388.4516537827526!2d-78.74879930447479!3d21.853737351650324!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8ed5230076a654bf%3A0xa2a08132d46ef8ee!2sTienda%20de%20U%C3%B1as%20(LUNAIL%20SHOP)!5e1!3m2!1ses!2scu!4v1769805027601!5m2!1ses!2scu"
              width="100%"
              height="200"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Lunail Nail Shop"
              className="w-full md:h-[300px]"
            ></iframe>
          </div>
          <div className="text-center mt-3">
            <a
              href="https://maps.app.goo.gl/fsUAk2cuYmtotFjF6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm"
            >
              <MapPin className="w-4 h-4" />
              Ver en Google Maps
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 space-y-3 md:space-y-4">
            <img
              src={logoLunail}
              alt="Lunail Nail Shop"
              className="h-12 md:h-16 w-auto object-contain bg-background rounded-lg p-2"
            />
            <p className="text-background/70 text-xs md:text-sm">
              Tu tienda de confianza para productos profesionales de uñas.
            </p>
            <div className="flex gap-3">
              <a href="#" className="p-2 bg-background/10 hover:bg-primary rounded-full transition-colors">
                <Instagram className="w-4 h-4 md:w-5 md:h-5" />
              </a>
              <a href="#" className="p-2 bg-background/10 hover:bg-primary rounded-full transition-colors">
                <Facebook className="w-4 h-4 md:w-5 md:h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-sm md:text-lg mb-3 md:mb-4">Enlaces</h4>
            <ul className="space-y-2 md:space-y-3 text-xs md:text-sm text-background/70">
              <li><a href="#" className="hover:text-primary transition-colors">Inicio</a></li>
              <li><a href="#catalogo" className="hover:text-primary transition-colors">Catálogo</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="font-display font-semibold text-sm md:text-lg mb-3 md:mb-4">Contacto</h4>
            <ul className="space-y-2 md:space-y-3 text-xs md:text-sm text-background/70">
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary flex-shrink-0" />
                <span>lestermg8509@gmail.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary flex-shrink-0" />
                <span>+53 53910913</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary flex-shrink-0" />
                <span>+53 56441571</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-xs md:text-sm">Calle Ramírez No.874 e/ Tejar y Pasaje Futura, Ortiz, Ciego de Ávila</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-background/20 text-center text-xs md:text-sm text-background/50">
          <p>&copy; {new Date().getFullYear()} Lunail Nail Shop. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
