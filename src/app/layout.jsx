import Navbar from "@/components/navbar.jsx";
import Footer from "@/components/footer.jsx";
import "@/components/style/layout.css"


export default function Layout({ children }){
    
    
    
    return(
        <html lang="es">
            <head>
                <meta charSet="UTF-8"/>
                <title>Revolucion Tecnologica</title>
            </head>
            <body>
                <Navbar />
                
                {children}
                
                <Footer />
            </body>
        </html>
    )
}

