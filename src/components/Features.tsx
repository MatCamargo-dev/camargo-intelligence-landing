import { ClockIcon, ChartBarIcon, DocumentTextIcon, UserGroupIcon } from '@heroicons/react/24/outline'

const features = [
  {
    title: 'Automação de Prazos',
    description: 'Nunca mais perca um prazo. Receba alertas automáticos e integre com seu calendário.',
    icon: ClockIcon,
  },
  {
    title: 'Dashboards Jurídicos',
    description: 'Visualize métricas de performance, financeiro e processual em tempo real.',
    icon: ChartBarIcon,
  },
  {
    title: 'Geração de Documentos',
    description: 'Crie petições e contratos em segundos com modelos inteligentes e variáveis.',
    icon: DocumentTextIcon,
  },
  {
    title: 'CRM Jurídico',
    description: 'Gerencie o relacionamento com seus clientes e acompanhe o funil de vendas.',
    icon: UserGroupIcon,
  },
]

export default function Features() {
  return (
    <section id="servicos" className="py-10 md:py-14 bg-surface -mx-6 px-6">
      <div className="container">
        <h2 className="text-3xl font-bold text-primary mb-8 text-center">Nossas Soluções</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/70 backdrop-blur-md p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all border border-white/60"
            >
              <feature.icon className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-dark">{feature.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{feature.description}</p>
              <button
                type="button"
                className="text-xs font-semibold text-primary hover:text-[var(--accent)] inline-flex items-center gap-1"
              >
                Saiba mais
                <span aria-hidden>{'→'}</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
