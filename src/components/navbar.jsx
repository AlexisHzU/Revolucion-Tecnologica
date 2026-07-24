
import "@/components/style/navbar.css"

export default function Navbar(){
    
    
    return(
        <header>
            <nav className="navbar">
                <div>
                    <a href="/">
                        <img className="logo" src="/logotipo.png" alt="logotipo"/>
                    </a>
                </div>
                
                <h1>La Revolución Tecnológica</h1>
                
                <div className="links">
                    <a className="control" href="">Indice</a>
                    <a className="control" href="">Sobre nosotros</a>
                    <a className="control" href="#inicio">⬆︎ Volver al incio</a>
                </div>
                
            </nav>
        </header>
    )
}