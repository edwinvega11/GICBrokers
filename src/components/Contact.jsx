import React from "react";

const Contact = () => {
  const contactInfo = [
    {
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      title: "Teléfono",
      value: "+52 (55) 1234-5678"
    },
    {
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: "Email",
      value: "info@gicbrokers.com.mx"
    },
    {
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: "Oficina",
      value: "Av. Insurgentes Sur 1234\nCol. Del Valle, CDMX"
    }
  ];

  const businessHours = [
    { day: "Lunes a Viernes", hours: "9:00 AM - 6:00 PM" },
    { day: "Sábados", hours: "9:00 AM - 2:00 PM" },
    { day: "Domingos", hours: "Cerrado" }
  ];

  return (
    <section id="contacto" className="py-20 px-4 bg-gradient-to-br from-gray-800 via-gray-700 to-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-blue-400 drop-shadow-[0_0_15px_rgba(96,165,250,0.3)]">Contacto</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            {contactInfo.map((info, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="bg-gradient-to-br from-blue-600 to-blue-500 p-3 rounded-lg shadow-[0_0_15px_rgba(59,130,246,0.4)]">
                  {info.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.3)]">{info.title}</h3>
                  <p className="text-gray-300 whitespace-pre-line">{info.value}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800/70 p-6 rounded-lg border border-gray-600 shadow-[0_0_20px_rgba(59,130,246,0.1)]">
            <h3 className="text-2xl font-bold mb-4 text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.3)]">Horarios de Atención</h3>
            <div className="space-y-2 text-gray-300">
              {businessHours.map((schedule, index) => (
                <p key={index}>
                  <span className="font-semibold">{schedule.day}:</span> {schedule.hours}
                </p>
              ))}
            </div>
            <div className="mt-6 p-4 bg-gradient-to-r from-blue-600 to-blue-500 rounded-lg shadow-[0_0_15px_rgba(59,130,246,0.4)]">
              <p className="text-center text-white font-semibold drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]">
                ¡Llámanos hoy mismo y obtén tu crédito en 24 horas!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact; 