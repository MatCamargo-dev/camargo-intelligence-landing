
export default function Footer() {
  return (
    <footer className="bg-dark text-white py-12">
      <div className="container grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-lg font-bold mb-4">Camargo Intelligence</h3>
          <p className="text-gray-400 text-sm">
            Consultoria especializada em tecnologia e dados para o setor jurídico.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-4">Links Rápidos</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#servicos" className="hover:text-white">Serviços</a></li>
            <li><a href="#cases" className="hover:text-white">Cases</a></li>
            <li><a href="#contato" className="hover:text-white">Contato</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-4">Contato</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="mailto:contato@exemplo.com" className="hover:text-white">contato@exemplo.com</a></li>
            <li><a href="https://linkedin.com/in/seu-perfil" target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <div className="container mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Camargo Intelligence. Todos os direitos reservados.
      </div>
    </footer>
  )
}
