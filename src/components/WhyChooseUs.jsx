import React from "react";

const WhyChooseUs = () => {
  const benefits = [
    {
      icon: (
        <svg className="w-12 h-12 text-blue-400 mx-auto mb-4 drop-shadow-[0_0_10px_rgba(96,165,250,0.4)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: "Especialistas en Créditos",
      description: "Experiencia específica en créditos para jubilados y pensionados"
    },
    {
      icon: (
        <svg className="w-12 h-12 text-blue-400 mx-auto mb-4 drop-shadow-[0_0_10px_rgba(96,165,250,0.4)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Respuesta Rápida",
      description: "Te respondemos en menos de 24 horas"
    },
    {
      icon: (
        <svg className="w-12 h-12 text-blue-400 mx-auto mb-4 drop-shadow-[0_0_10px_rgba(96,165,250,0.4)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: "Proceso Transparente",
      description: "Sin sorpresas ni cargos ocultos"
    },
    {
      icon: (
        <svg className="w-12 h-12 text-blue-400 mx-auto mb-4 drop-shadow-[0_0_10px_rgba(96,165,250,0.4)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Sin Complicaciones",
      description: "Proceso simple y directo"
    }
  ];

  return (
    <section id="servicios" className="py-20 px-4 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-blue-400 drop-shadow-[0_0_15px_rgba(96,165,250,0.3)]">Por Qué Elegirnos</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center group">
              <div className="bg-gray-800/60 p-6 rounded-lg hover:bg-gray-700/70 transition-all duration-300 border border-gray-700 hover:border-blue-500/30 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] h-64 flex flex-col justify-center">
                {benefit.icon}
                <h3 className="text-xl font-bold mb-2 text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.3)]">{benefit.title}</h3>
                <p className="text-gray-300 text-sm">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs; 