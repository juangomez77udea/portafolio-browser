import React from 'react';

const MiddleSection = () => {
      return (
            <section className="mr-40 flex-1 bg-linear-to-br from-[#9DA0AA] via-[#d1d3d8] to-white rounded-2xl shadow-inner overflow-auto">
                  <div className="p-12 auto">
                        <h1 className="text-[#25478a] text-6xl font-bold mb-12 tracking-tight">Pitch</h1>
                        <div className="space-y-8 text-[#25478a] text-lg font-medium leading-relaxed">
                              <p>Soy un Ingeniero de Sistemas en formación (9° semestre) con una mentalidad orientada a la resolución práctica de problemas. Mi perfil es híbrido: poseo la capacidad técnica para construir aplicaciones robustas Full Stack (Java, Spring Boot, React) y la agilidad analítica para asegurar su calidad.</p>
                              <p>Mi diferencial radica en mi trayectoria como Auditor Técnico. Esta experiencia me dotó de una disciplina rigurosa para detectar anomalías y garantizar el cumplimiento de estándares, habilidades que hoy traslado al Aseguramiento de la Calidad (QA). No solo escribo código; diseño estrategias de prueba que aseguran que el software funcione correctamente bajo cualquier escenario de estrés o lógica de negocio.</p>
                              <div className="pt-4">
                                    <h3 className="text-xl font-bold mb-4">¿Qué busco?</h3>
                                    <p>Aportar mi versatilidad y capacidad de organización en entornos que desafíen mis habilidades técnicas y mi atención al detalle, contribuyendo a crear productos digitales impecables y escalables."</p>
                              </div>
                        </div>
                  </div>
            </section>
      );
};

export default MiddleSection;