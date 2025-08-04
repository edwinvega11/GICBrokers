import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Top Section - Logos and Contact Information */}
        <div className="grid md:grid-cols-4 gap-8 items-center mb-8">
          {/* Left - Costs and Commissions */}
          <div className="md:col-span-1">
            <h3 className="text-blue-400 font-semibold text-lg">Costos y comisiones</h3>
          </div>
          
          {/* Middle Left - Buró Logo */}
          <div className="md:col-span-1 flex justify-center">
            <a href="https://www.buro.gob.mx/general_gob.php?id_sector=69&id_periodo=41" target="_blank" rel="noopener noreferrer">
            <img 
              src="/buro-1.jpeg" 
              alt="Buró de Entidades Financieras" 
              className="w-24 h-24 object-contain"
            />
            </a>
          </div>
          
          {/* Middle Right - CONDUSEF Logo */}
          <div className="md:col-span-1 flex justify-center">
            <a href="https://www.condusef.gob.mx/" target="_blank" rel="noopener noreferrer">
            <img 
              src="/condusef-1.png" 
              alt="CONDUSEF" 
              className="w-24 h-24 object-contain"
            />
            </a>
          </div>
          
          {/* Right - Contact Information */}
          <div className="md:col-span-1 text-right">
            <div className="text-white text-sm space-y-1">
              <p>Teléfono: 800 145 6225 / 1 GLOBAL</p>
              <p>L - V: 9:00 a 18:00 horas</p>
              <p>
                Correo electrónico:{" "}
                <a 
                  href="mailto:une@globalmoney.com" 
                  className="text-blue-400 hover:text-blue-300 transition-colors"
                >
                  une@gicbrokers.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Middle Section - Legal Disclaimer */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <div className="text-center">
            <p className="text-gray-400 text-sm leading-relaxed max-w-4xl mx-auto">
              El Buró de Entidades Financieras contiene información de GIC Brokers sobre nuestro desempeño frente a los Usuarios, por la prestación de productos y servicios. Te invitamos a consultarlo en la página{" "}
              <a 
                href="https://buro.gob.mx/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 transition-colors"
              >
                https://buro.gob.mx/
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Section - Copyright */}
        <div className="border-t border-gray-800 pt-8">
          <div className="text-center">
            <p className="text-gray-500 text-sm">
              © 2025 Copyright
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 