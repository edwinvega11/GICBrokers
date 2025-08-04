import React from "react";

const Hero = () => {
  return (
    <section id="inicio" className="py-20 px-4 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.15) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)`
        }}></div>
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(96,165,250,0.3)]">
              GIC Brokers
            </h1>
            <p className="text-xl md:text-2xl text-blue-300 mb-8 leading-relaxed drop-shadow-[0_0_10px_rgba(147,197,253,0.2)]">
              Te ayudamos a obtener el crédito que mereces.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Especialistas en créditos para jubilados y pensionados en México. 
              Más de 10 años de experiencia ayudando a personas que han dedicado 
              su vida al trabajo a obtener los recursos financieros que necesitan.
            </p>
          </div>
          <div className="flex justify-center md:justify-end">
            <div className="w-64 h-56 md:w-96 md:h-80 rounded-lg shadow-[0_0_30px_rgba(59,130,246,0.3)] border border-blue-500/20 overflow-hidden">
              <img 
                src="/stockHero.jpg" 
                alt="Hero" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero; 