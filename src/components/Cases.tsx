
const cases = [
  {
    title: 'Escritório de Advocacia de Médio Porte',
    problem: 'Dificuldade em acompanhar prazos de 500+ processos mensais.',
    solution: 'Implementação de robô de captura de andamentos e alertas no WhatsApp.',
    result: 'Redução de 90% no risco de perda de prazos e economia de 20h semanais da equipe.'
  },
  {
    title: 'Departamento Jurídico de Empresa do Setor Industrial',
    problem: 'Falta de visibilidade sobre o passivo trabalhista.',
    solution: 'Criação de Dashboard em Power BI integrado ao ERP jurídico.',
    result: 'Identificação de ofensores e redução de 15% no passivo em 6 meses.'
  }
]

export default function Cases() {
  return (
    <section id="cases" className="py-10 md:py-14 bg-surface -mx-6 px-6">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
          <div>
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-xs font-semibold text-primary mb-4">
              Resultados reais com escritórios e departamentos jurídicos
            </div>
            <h2 className="text-3xl font-bold text-primary mb-3">Cases de Sucesso</h2>
            <p className="text-gray-600 max-w-2xl">
              Alguns exemplos práticos de como a Camargo Intelligence trouxe previsibilidade, eficiência e redução de riscos para operações jurídicas.
            </p>
          </div>

        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {cases.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-8 border border-gray-100"
            >
              <p className="text-xs font-semibold text-primary/70 uppercase tracking-wide mb-2">
                Case {index + 1}
              </p>
              <h3 className="text-2xl font-bold text-dark mb-4">{item.title}</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-semibold text-primary">Problema</span>
                  <p className="text-gray-600">{item.problem}</p>
                </div>
                <div>
                  <span className="font-semibold text-primary">Solução</span>
                  <p className="text-gray-600">{item.solution}</p>
                </div>
                <div>
                  <span className="font-semibold text-primary">Resultado</span>
                  <p className="text-gray-600">{item.result}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
