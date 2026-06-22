function Footer() {
    return(
        <footer className="w-full mx-auto py-20 px-20 bg-gray-900 text-white flex flex-col sm:flex-row gap-10">
            <div className="w-1/4 flex flex-col">
                <h4 className="text-2xl font-bold"> MeuSite</h4>
                <p className="text-gray-500"> Teste</p>
                <div className="gap-5">
                    <i className="bi bi-facebook"></i>
                    <i className="bi bi-twitter"></i>
                    <i className="bi bi-instagram"></i>
                </div>
            </div>
            <div className="w-1/4 flex flex-col">
                <h5 className="text-1xl font-bold">Navegação</h5>
                <p className="text-gray-500">Home</p>
                <p className="text-gray-500">Sobre</p>
                <p className="text-gray-500">Serviços</p>
                <p className="text-gray-500">Contatos</p>
            </div>
            <div className="w-1/4 flex flex-col">
                <h5 className="text-1xl font-bold">Empresa</h5>
                <p className="text-gray-500">Carreiras</p>
                <p className="text-gray-500">Blog</p>
                <p className="text-gray-500">Privacidade</p>
                <p className="text-gray-500">Termos</p>
            </div>
            <div className="w-1/4 flex flex-col">
                <h5 className="text-1xl font-bold">Newsletter</h5>
                <p className="text-gray-500">Receba novidades diretamente no seu cu</p>
                <input type="email" placeholder="Digite seu email"
                    className="px-4 py-2 rounded-lg bg-gray-100 text-gray-900"/>
            </div>
        </footer>

    );
}

export default Footer