import { PhoneIcon } from '@heroicons/react/24/outline'

export default function Contact() {
  const whatsappNumber = '5515997228231'

  return (
    <section id="contato" className="py-10 md:py-14 bg-surface -mx-6 px-6">
      <div className="container max-w-4xl">
        <h2 className="text-3xl font-bold text-primary mb-6 text-center">Vamos conversar?</h2>
        
  <div className="grid md:grid-cols-2 gap-10 bg-white p-6 md:p-8 rounded-xl shadow-sm">
          <div>
            <h3 className="text-xl font-semibold mb-4">Agende um diagnóstico</h3>
            <p className="text-gray-600 mb-6">
              Entenda como a tecnologia pode alavancar seus resultados. Preencha o formulário ou chame no WhatsApp.
            </p>
            
            <div className="space-y-4">
              <p className="text-sm text-gray-500">
                <strong>Disponibilidade:</strong> Segunda a Sexta, 9h às 18h.
              </p>
              <p className="text-sm text-gray-500">
                <strong>Retorno:</strong> Em até 24 horas úteis.
              </p>
              
              <a 
                href={`https://wa.me/${whatsappNumber}`} 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:underline mt-4"
              >
                <PhoneIcon className="w-5 h-5" />
                Chamar no WhatsApp agora
              </a>
            </div>
          </div>

          <form className="space-y-4" action="mailto:seuemail@exemplo.com" method="post" encType="text/plain">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                placeholder="Seu nome"
                required
              />
            </div>
            <div>
              <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">Empresa</label>
              <input 
                type="text" 
                id="company" 
                name="company" 
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                placeholder="Nome do escritório ou empresa"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                placeholder="seu@email.com"
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Mensagem</label>
              <textarea 
                id="message" 
                name="message" 
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                placeholder="Como posso ajudar?"
                required
              ></textarea>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button 
                type="submit" 
                className="flex-1 bg-primary text-white py-3 rounded-md font-semibold hover:bg-opacity-90 transition-colors"
              >
                Enviar mensagem
              </button>
              <a
                href="#"
                // TODO: trocar por link real do Calendly
                className="flex-1 inline-flex items-center justify-center border border-primary/30 text-primary py-3 rounded-md font-semibold hover:border-primary hover:bg-primary/5 transition-colors text-sm"
              >
                Agende diagnóstico
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
