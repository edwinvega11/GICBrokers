import React from "react";

const HowItWorks = () => {
  const steps = [
    {
      number: "1",
      title: "Contáctanos",
      description: "Llámanos o envíanos un mensaje. Te responderemos en menos de 24 horas."
    },
    {
      number: "2",
      title: "Evaluamos tu caso",
      description: "Analizamos tu situación financiera y te presentamos las mejores opciones disponibles."
    },
    {
      number: "3",
      title: "Recibe tu crédito",
      description: "Una vez aprobado, recibirás tu crédito en tu cuenta bancaria en tiempo récord."
    }
  ];

  return (
    <section id="requisitos" className="py-20 px-4 bg-gradient-to-br from-gray-800 via-gray-700 to-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-blue-400 drop-shadow-[0_0_15px_rgba(96,165,250,0.3)]">Cómo Funciona</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center group">
              <div className="bg-gray-800/70 p-8 rounded-lg hover:bg-gray-700/80 transition-all duration-300 transform hover:scale-105 border border-gray-600 hover:border-blue-500/30 hover:shadow-[0_0_25px_rgba(59,130,246,0.2)]">
                <div className="bg-gradient-to-br from-blue-600 to-blue-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_15px_rgba(59,130,246,0.4)]">
                  <span className="text-2xl font-bold text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">{step.number}</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.3)]">{step.title}</h3>
                <p className="text-gray-300">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks; 