"use client";
import { useState, useRef } from 'react';
import '@/components/style/navbar.css';

export default function Trabajo() {
    const [menuOpen, setMenuOpen] = useState(false);
    const videoRef = useRef(null);
    
    const closeMenu = () => setMenuOpen(false);
    
    const handleVideoError = () => {
        console.warn('No se encontró el video. Reemplaza "tu-video.mp4" por tu archivo real.');
    };
    
    return (
        <>
        {/* Fondo animado tipo "blob" */}
        <div className="bg-glow" aria-hidden="true">
            <span className="blob blob--violet"></span>
            <span className="blob blob--cyan"></span>
            <span className="blob blob--magenta"></span>
        </div>
        
        {/* HEADER */}
        <header className="site-header">
            <a href="#inicio" className="logo" aria-label="Ir al inicio">
            <span className="logo__ring"></span>
            <span className="logo__text">
                pulso<span className="logo__dot">.</span>
            </span>
            </a>
            
            <nav className={`nav ${menuOpen ? 'is-open' : ''}`} id="nav">
            <ul className="nav__list">
                <li><a href="#inicio" onClick={closeMenu}>Inicio</a></li>
                <li><a href="#articulos" onClick={closeMenu}>Artículos</a></li>
                <li><a href="#nosotros" onClick={closeMenu}>Nosotros</a></li>
                <li><a href="#contacto" onClick={closeMenu}>Contacto</a></li>
            </ul>
            </nav>
            
            <button
            className={`menu-toggle ${menuOpen ? 'is-active' : ''}`}
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            aria-controls="nav"
            onClick={() => setMenuOpen(!menuOpen)}
            >
            <span></span>
            <span></span>
            <span></span>
            </button>
        </header>
        
        {/* HERO */}
        <section className="hero" id="inicio">
            <div className="hero__video-wrap">
            {/* Reemplaza el src por tu propio video */}
            <video
                ref={videoRef}
                className="hero__video"
                autoPlay
                muted
                loop
                playsInline
                onError={handleVideoError}
            >
                <source src="/tu-video.mp4" type="video/mp4" />
            </video>
            <div className="hero__video-overlay"></div>
            </div>
            
            <div className="hero__content">
            <p className="hero__eyebrow">// blog de tecnología y creatividad</p>
            <h1 className="hero__title">
                Ideas que se mueven
                <br />
                a la velocidad del <span className="hero__title-accent">código</span>
            </h1>
            <p className="hero__subtitle">
                Historias, experimentos y aprendizajes sobre tecnología, diseño y todo lo que
                nace de crear cosas nuevas.
            </p>
            <a href="#articulos" className="hero__cta">Ver artículos</a>
            </div>
            
            <a href="#articulos" className="hero__scroll" aria-label="Bajar a la siguiente sección">
            <span>scroll</span>
            <span className="hero__scroll-line"></span>
            </a>
            
            {/* Divisor ondulado */}
            <svg
            className="hero__divider"
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            aria-hidden="true"
            >
            <path d="M0,40 C240,80 480,0 720,20 C960,40 1200,10 1440,50 L1440,80 L0,80 Z"></path>
            </svg>
        </section>
        
        {/* El resto de tu blog empieza aquí */}
        <main id="articulos" style={{ minHeight: '60vh' }}></main>
        </>
    );
    }

