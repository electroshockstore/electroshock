import { MapPin, Phone, Mail, Clock, ExternalLink, MessageCircle } from 'lucide-react';

const Footer = () => {
  const locations = [
    {
      name: 'Bingo BZ Cruce (Puerta)',
      address: 'Cruce Florencio Varela, Provincia de Buenos Aires',
      mapsUrl: 'https://maps.app.goo.gl/ivNLJMo7kHxtdUJAA'
    },
    {
      name: 'Carrefour (Patio Comidas)',
      address: 'Av. Gral. José de San Martín 554. Florencio Varela, Provincia de Buenos Aires',
      mapsUrl: 'https://maps.app.goo.gl/kXdMaP1UVaRw5x767'
    }
  ];

  return (
    <footer className="w-full bg-[#0a0c12] text-white pt-16 pb-24 lg:pb-12 relative overflow-hidden border-t border-white/5">
      {/* Elementos decorativos de fondo - Más sutiles en mobile */}
      <div 
        className="absolute top-0 left-1/4 w-48 h-48 lg:w-96 lg:h-96 bg-blue-600/10 lg:bg-blue-600/20 rounded-full pointer-events-none" 
        style={{ filter: 'blur(20px)' }}
      />
      <div 
        className="absolute bottom-0 right-1/4 w-48 h-48 lg:w-96 lg:h-96 bg-emerald-600/10 lg:bg-emerald-600/20 rounded-full pointer-events-none" 
        style={{ filter: 'blur(20px)' }}
      />
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 lg:w-64 lg:h-64 bg-purple-600/8 lg:bg-purple-600/12 rounded-full pointer-events-none" 
        style={{ filter: 'blur(15px)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* --- LAYOUT MOBILE (igual que desktop pero vertical) --- */}
        <div className="lg:hidden space-y-6">
          {/* Columna 1: Brand & Description */}
          <div className="space-y-4">
            <div className="relative">
              <div 
                className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-full" 
                style={{ filter: 'blur(40px)' }}
              />
              <div className="relative flex items-center gap-3">
                <div className="p-3 bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 rounded-2xl border border-white/20 shadow-2xl shadow-blue-900/40">
                  <img src="/logotipo_tiny.png" alt="Logo" className="h-10 w-auto" />
                </div>
                <div>
                  <h3 className="text-2xl font-black tracking-tighter bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">ElectroShock</h3>
                  <div className="h-1 w-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-1" />
                </div>
              </div>
            </div>
            
            <p className="text-gray-400 text-sm leading-relaxed font-medium">
              Elevando tu experiencia tecnológica con componentes de alta gama y asesoramiento especializado. <span className="text-blue-400 font-bold">Expertos en hardware de alto rendimiento.</span>
            </p>
          </div>

          {/* Columna 2: Contact & Hours */}
          <div className="space-y-4">
            <h4 className="text-sm font-black uppercase tracking-[0.3em] text-blue-400 flex items-center gap-2">
              <div className="w-1 h-4 bg-blue-500 rounded-full" />
              Contacto
            </h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600/20 to-blue-700/10 border border-blue-500/30 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-blue-400" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-wider">Horarios</p>
                  <p className="text-sm font-black text-white">Lun - Dom: 9h a 21h</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600/20 to-emerald-700/10 border border-emerald-500/30 flex items-center justify-center">
                  <Phone className="h-5 w-5 text-emerald-400" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-wider">Ventas</p>
                  <p className="text-sm font-black text-white">WhatsApp Oficial</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600/20 to-purple-700/10 border border-purple-500/30 flex items-center justify-center">
                  <Mail className="h-5 w-5 text-purple-400" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-wider">Email</p>
                  <p className="text-sm font-black text-white">info@electroshock.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Columna 3: Sucursales & Map */}
          <div className="space-y-4">
             <div className="flex items-center justify-between">
               <h4 className="text-sm font-black uppercase tracking-[0.3em] text-blue-400 flex items-center gap-2">
                 <div className="w-1 h-4 bg-blue-500 rounded-full" />
                 Puntos De Retiro
               </h4>
               <div className="px-3 py-1.5 bg-blue-600/20 border border-blue-500/30 rounded-full">
                 <span className="text-[10px] font-black text-blue-400">2 SUCURSALES</span>
               </div>
             </div>
             
             {/* Ubicaciones */}
             <div className="space-y-3">
               {locations.map((loc, i) => (
                 <a 
                   key={i} 
                   href={loc.mapsUrl}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="group flex items-center justify-between p-4 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/10 hover:border-blue-500/40 hover:bg-white/15 transition-all cursor-pointer"
                 >
                    <div className="flex items-center gap-3">
                      {/* Punto indicador sin animate-pulse para mejor performance */}
                      <div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)]" />
                      <div>
                        <p className="text-sm font-black text-white leading-none">{loc.name}</p>
                        <p className="text-xs text-gray-400 mt-1.5 font-semibold">{loc.address}</p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-gray-600 group-hover:text-blue-400 transition-colors" />
                 </a>
               ))}
             </div>

             {/* Mapa */}
             <div className="relative h-48 rounded-[2rem] overflow-hidden border border-white/20 shadow-2xl group cursor-pointer">
                <a 
                  href="https://www.google.com/maps/search/Florencio+Varela,+Buenos+Aires/@-34.78,-58.28,13z"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full h-full"
                >
                  <img 
                    src="/images/map_location.webp"
                    alt="Mapa de ubicaciones ElectroShock"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c12]/40 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-3 left-3 px-3 py-1.5 bg-blue-600 rounded-full shadow-xl">
                    <span className="text-[9px] font-black text-white uppercase tracking-wider">📍 Ver en Maps</span>
                  </div>
                </a>
             </div>
          </div>
        </div>


        {/* --- LAYOUT DESKTOP --- */}
        <div className="hidden lg:grid grid-cols-12 gap-10 items-start">
          
          {/* Columna 1: Brand & Description */}
          <div className="col-span-4 space-y-8">
            <div className="relative">
              <div 
                className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-full" 
                style={{ filter: 'blur(40px)' }}
              />
              <div className="relative flex items-center gap-4">
                <div className="p-4 bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 rounded-3xl border border-white/20 shadow-2xl shadow-blue-900/40">
                  <img src="/logotipo_tiny.png" alt="Logo" className="h-14 w-auto" />
                </div>
                <div>
                  <h3 className="text-4xl font-black tracking-tighter bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">ElectroShock</h3>
                  <div className="h-1 w-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-1.5" />
                </div>
              </div>
            </div>
            
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm font-medium">
              Elevando tu experiencia tecnológica con componentes de alta gama y asesoramiento especializado. <span className="text-blue-400 font-bold">Expertos en hardware de alto rendimiento.</span>
            </p>
          </div>

          {/* Columna 2: Contact & Hours */}
          <div className="col-span-3 space-y-6">
            <h4 className="text-sm font-black uppercase tracking-[0.3em] text-blue-400 flex items-center gap-2">
              <div className="w-1 h-4 bg-blue-500 rounded-full" />
              Contacto
            </h4>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600/20 to-blue-700/10 border border-blue-500/30 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-blue-400" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-wider">Horarios</p>
                  <p className="text-base font-black text-white">Lun - Dom: 9h a 21h</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600/20 to-emerald-700/10 border border-emerald-500/30 flex items-center justify-center">
                  <Phone className="h-6 w-6 text-emerald-400" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-wider">Ventas</p>
                  <p className="text-base font-black text-white">WhatsApp Oficial</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600/20 to-purple-700/10 border border-purple-500/30 flex items-center justify-center">
                  <Mail className="h-6 w-6 text-purple-400" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-wider">Email</p>
                  <p className="text-base font-black text-white">info@electroshock.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Columna 3: Sucursales & Map - Full Width Grid */}
          <div className="col-span-5 space-y-5">
             <div className="flex items-center justify-between">
               <h4 className="text-sm font-black uppercase tracking-[0.3em] text-blue-400 flex items-center gap-2">
                 <div className="w-1 h-4 bg-blue-500 rounded-full" />
                 Puntos De Retiro
               </h4>
              
             </div>
             
             {/* Grid: Ubicaciones + Mapa lado a lado */}
             <div className="grid grid-cols-2 gap-5">
               {/* Ubicaciones */}
               <div className="space-y-3">
                 {locations.map((loc, i) => (
                   <a 
                     key={i} 
                     href={loc.mapsUrl}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="group flex items-center justify-between p-4 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/10 hover:border-blue-500/40 hover:bg-white/15 transition-all cursor-pointer"
                   >
                      <div className="flex items-center gap-3">
                        {/* Punto indicador sin animate-pulse para mejor performance */}
                        <div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)]" />
                        <div>
                          <p className="text-sm font-black text-white leading-none">{loc.name}</p>
                          <p className="text-xs text-gray-400 mt-1.5 font-semibold">{loc.address}</p>
                        </div>
                      </div>
                      <ExternalLink className="h-4 w-4 text-gray-600 group-hover:text-blue-400 transition-colors" />
                   </a>
                 ))}
               </div>

               {/* Mapa Desktop - Lado derecho con estilo mejorado */}
               <div className="relative h-full min-h-[160px] rounded-[2rem] overflow-hidden border border-white/20 shadow-2xl group cursor-pointer">
                  <a 
                    href="https://www.google.com/maps/search/Florencio+Varela,+Buenos+Aires/@-34.78,-58.28,13z"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full h-full"
                  >
                    <img 
                      src="/images/map_location.webp"
                      alt="Mapa de ubicaciones ElectroShock"
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c12]/40 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute top-3 left-3 px-3 py-1.5 bg-blue-600 rounded-full shadow-xl">
                      <span className="text-[9px] font-black text-white uppercase tracking-wider">📍 Ver en Maps</span>
                    </div>
                  </a>
               </div>
             </div>
          </div>
        </div>

        {/* Footer Bottom Responsive */}
        <div className="mt-4 pt-8 border-t border-white/10 flex flex-col lg:flex-row justify-between items-center gap-4 lg:gap-6">
          {/* Copyright - Responsive */}
          <div className="flex items-center gap-2 lg:gap-3 flex-wrap justify-center lg:justify-start">
            <div className="hidden sm:block w-6 lg:w-10 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
            <p className="text-[10px] sm:text-[11px] font-bold text-gray-500 uppercase tracking-[0.15em] sm:tracking-[0.2em] text-center lg:text-left">
              © 2025 ElectroShock · Buenos Aires, Argentina
            </p>
            <div className="hidden sm:block w-6 lg:w-10 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
          </div>
          
          {/* Desarrollado por - Responsive */}
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 lg:gap-4">
            <span className="text-xs sm:text-sm lg:text-[15px] font-bold text-gray-600 uppercase tracking-wider">Desarrollado por</span>
            <div className="px-4 py-2 sm:px-5 sm:py-2.5 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-xl border border-white/20 shadow-lg">
               <span className="text-base sm:text-lg font-black bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">Electroshock</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;