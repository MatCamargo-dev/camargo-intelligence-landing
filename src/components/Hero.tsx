import { ArrowRightIcon } from '@heroicons/react/24/outline'
import heroIllustration from '../assets/hero-illustration.svg'

export default function Hero(){
  const whatsappNumber = '5515997228231'

  return (
    <section className='py-8 md:py-16 flex flex-col-reverse md:flex-row items-center gap-12'>
      <div className='flex-1 space-y-6'>
        <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs font-medium text-primary'>
          <span className='w-2 h-2 rounded-full bg-primary'></span>
          <span>Camargo Intelligence · Automação Jurídica</span>
        </div>
        <h1 className='text-4xl md:text-5xl font-bold text-primary leading-tight'>
          Automação e Dados para Escritórios de Advocacia
        </h1>
        <p className='text-lg text-gray-600'>
          Pare de controlar prazos em planilhas e e-mails soltos. Automatize alertas, padronize peças e tenha clareza sobre o desempenho do seu escritório.
        </p>
        <div className='flex flex-col sm:flex-row gap-4 items-center sm:items-center'>
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target='_blank'
            rel='noreferrer'
            className='inline-flex justify-center items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary to-[var(--accent)] text-white font-semibold shadow-md hover:shadow-lg hover:brightness-110 transition-all'
          >
            Solicitar diagnóstico gratuito
            <ArrowRightIcon className='w-5 h-5' />
          </a>
        </div>
        <p className='text-sm text-gray-500 mt-1'>
          Diagnóstico inicial sem custo · Retorno em até 24h úteis
        </p>
      </div>
      <div className='flex-1'>
        <img src={heroIllustration} alt='Automação Jurídica' className='w-full h-auto' />
      </div>
    </section>
  )
}