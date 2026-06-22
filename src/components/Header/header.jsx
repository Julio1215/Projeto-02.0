function Header() {
    return(
        <header className="w-full bg-gray-950 fixed top-0 left-0 shadow-lg">
        <div className="w-full xl:w-7xl py-4 mx-auto flex items-center justify-around xl:justify-between">
            {/*<!-- Icone -->*/}
            <div className="md:hidden">
                <button id="menu-toggle">
                    <i className="bi bi-list text-3xl"></i>
                </button>
            </div>
            {/*-- Logo -->*/}
            <div>
                <h1 className="text-2xl font-bold">Meu Site</h1>
            </div>
            {/*-- Menu ja com JS-->*/}
            <nav className="hidden md:flex gap-20">
            </nav>
            {/*-- Login -->*/}
            <div className="flex gap-4">
                <button className="bg-purple-600 px-4 py-2 rounded-lg hover:bg-gray-800">Login</button>
                <img src="https://i.pravatar.cc/?img=7" className="w-14 h-14 rounded-full" alt="Foto de Perfil"/>
            </div>
        </div>
    </header>

    );
}

export default Header