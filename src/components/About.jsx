import React from "react";

const About = () => {
  return (
    <section id="nosotros" className="py-20 px-4 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-blue-400 drop-shadow-[0_0_15px_rgba(96,165,250,0.3)]">Sobre Nosotros</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              En GIC Brokers, entendemos que los jubilados y pensionados merecen acceso a servicios financieros de calidad. 
              Nos especializamos en facilitar el proceso de obtención de créditos para personas que han dedicado su vida al trabajo.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Nuestro equipo de expertos financieros trabaja directamente con las principales instituciones bancarias 
              para asegurar que obtengas las mejores condiciones y tasas de interés disponibles en el mercado.
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 p-8 rounded-lg shadow-[0_0_30px_rgba(59,130,246,0.3)] border border-blue-500/20">
            <div className="text-center">
              <svg className="w-16 h-16 text-white mx-auto mb-4 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-2xl font-bold mb-4 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">Especialistas en Créditos</h3>
              <p className="text-blue-100">
                Fundada por un equipo de profesionales del sector bancario con más de 100+ años de experiencia combinada.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About; 