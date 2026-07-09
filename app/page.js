"use client";

import React, { useEffect, useState } from 'react';
import { 
  FaWhatsapp, 
  FaEnvelope, 
  FaPhoneAlt, 
  FaMapMarkerAlt, 
  FaRegCheckCircle, 
  FaHandshake, 
  FaMedal, 
  FaClock, 
  FaUserTie,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTags,
  FaAward,
  FaIndustry,
  FaTools,
  FaTruck
} from 'react-icons/fa';
import { MdOutlineSecurity } from 'react-icons/md';
import Logo from './components/Logo';

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    // Simple intersection observer for scroll reveal animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target.classList.contains('reveal-up')) {
            entry.target.classList.add('animate-fade-up');
          }
          if (entry.target.classList.contains('reveal-left')) {
            entry.target.classList.add('animate-fade-left');
          }
          if (entry.target.classList.contains('reveal-zoom')) {
            entry.target.classList.add('animate-zoom-in');
          }
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-zoom');
    elements.forEach(el => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      elements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <main>
      {/* Navbar */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-logo" style={{ cursor: 'pointer' }} onClick={() => window.scrollTo(0,0)}>
          <Logo width={340} />
        </div>
        <div className="navbar-links">
          <a href="#inicio">Inicio</a>
          <a href="#nosotros">Quiénes Somos</a>
          <a href="#productos">Productos</a>
          <a href="#servicios">Servicios</a>
          <a href="#contacto">Contacto</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="hero">
        <div className="hero-content reveal-up">
          <h1 className="hero-title">Bienvenidos a Materiales y Aceros Franc S.A. de C.V.</h1>
          <p className="hero-subtitle">
            Somos una empresa dedicada a la venta y distribución de materiales y acero para la industria, construcción y proyectos en general.
            Nos comprometemos a ofrecer productos de calidad, excelente atención y precios competitivos para satisfacer las necesidades de nuestros clientes.
          </p>
          <div className="hero-phrase">
            CALIDAD, CONFIANZA Y SERVICIO EN UN SOLO LUGAR.
          </div>
          <div className="hero-buttons">
            <a href="#contacto" className="btn btn-primary">Solicitar Cotización</a>
            <a href="https://wa.me/528121978206" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <FaWhatsapp style={{ marginRight: '8px', verticalAlign: 'middle' }} />
              Contactar por WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section id="nosotros" className="section about">
        <div className="about-img-container reveal-left">
          <img src="/about_us.png" alt="Materiales y Aceros Franc" />
        </div>
        <div className="about-text reveal-up">
          <h2>¿Quiénes Somos?</h2>
          <p>
            En <strong>Materiales y Aceros Franc</strong> contamos con la experiencia y el compromiso para brindar soluciones en materiales de acero y construcción a empresas, contratistas y público en general.
          </p>
          <p>
            Nuestro objetivo es construir relaciones de confianza ofreciendo productos de calidad, entregas puntuales y un servicio personalizado.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section" style={{ paddingTop: '0' }}>
        <div className="mission-vision">
          <div className="card-elegant reveal-up">
            <h3>Misión</h3>
            <p>
              Brindar materiales de la mejor calidad con un servicio eficiente, precios competitivos y atención personalizada, contribuyendo al éxito de cada proyecto de nuestros clientes.
            </p>
          </div>
          <div className="card-elegant reveal-up" style={{ animationDelay: '0.2s' }}>
            <h3>Visión</h3>
            <p>
              Ser una empresa reconocida a nivel regional por la calidad de nuestros productos, nuestro compromiso con los clientes y la excelencia en el servicio.
            </p>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="section values">
        <h2 className="section-title reveal-up">Nuestros Valores</h2>
        <div className="values-grid">
          {[
            { icon: <FaRegCheckCircle />, title: "Honestidad" },
            { icon: <MdOutlineSecurity />, title: "Responsabilidad" },
            { icon: <FaMedal />, title: "Calidad" },
            { icon: <FaHandshake />, title: "Compromiso" },
            { icon: <FaClock />, title: "Puntualidad" },
            { icon: <FaUserTie />, title: "Atención al Cliente" }
          ].map((val, idx) => (
            <div key={idx} className="value-card reveal-zoom" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="value-icon">{val.icon}</div>
              <h3>{val.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Productos */}
      <section id="productos" className="section products">
        <h2 className="section-title reveal-up">Nuestros Productos</h2>
        <div className="products-grid">
          {[
            { name: "PTR", img: "/product_ptr.png" },
            { name: "Tubería", img: "/product_tuberia.png" },
            { name: "Perfiles Estructurales", img: "/product_perfiles.png" },
            { name: "Vigas", img: "/product_viga.png" },
            { name: "Canales", img: "/product_canales.png" },
            { name: "Ángulos", img: "/product_angulos.png" },
            { name: "Soleras", img: "/product_soleras.png" },
            { name: "Placas", img: "/product_placas.png" },
            { name: "Lámina Galvanizada", img: "/product_lamina.png" },
            { name: "Varilla", img: "/product_varilla.png" },
            { name: "Material para Construcción", img: "/product_construccion.png" }
          ].map((prod, idx) => (
            <div key={idx} className="product-card reveal-up" style={{ animationDelay: `${(idx % 4) * 0.1}s` }}>
              <div className="product-img-wrapper">
                <img src={prod.img} alt={prod.name} className="product-img" />
              </div>
              <div className="product-info">
                <h3>{prod.name}</h3>
                <a href="#contacto" className="product-btn" style={{ textAlign: 'center', display: 'block' }}>Solicitar Cotización</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="section services">
        <h2 className="section-title reveal-up">Nuestros Servicios</h2>
        <div className="services-list">
          {[
            { icon: <FaTools />, text: "Venta de materiales para construcción" },
            { icon: <FaIndustry />, text: "Atención a empresas y particulares" },
            { icon: <FaTruck />, text: "Venta por mayoreo y menudeo" },
            { icon: <FaTags />, text: "Cotizaciones sin compromiso" },
            { icon: <FaWhatsapp />, text: "Atención rápida por WhatsApp" }
          ].map((srv, idx) => (
            <div key={idx} className="service-item reveal-left" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="service-icon">{srv.icon}</div>
              <p>{srv.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section why-us">
        <h2 className="section-title reveal-up">¿Por qué elegirnos?</h2>
        <div className="why-grid">
          {[
            { icon: <FaAward />, title: "Productos de Calidad" },
            { icon: <FaUserTie />, title: "Excelente Atención" },
            { icon: <FaTags />, title: "Precios Competitivos" },
            { icon: <FaHandshake />, title: "Compromiso con cada Cliente" }
          ].map((item, idx) => (
            <div key={idx} className="why-card reveal-zoom" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="icon">{item.icon}</div>
              <h3>{item.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="section contact">
        <div className="map-container reveal-left">
          <iframe 
            src="https://maps.google.com/maps?q=L%C3%A1zaro%20C%C3%A1rdenas%202224%2C%20Zona%20Loma%20Larga%20Oriente%2C%20San%20Pedro%20Garza%20Garc%C3%ADa&t=&z=15&ie=UTF8&iwloc=&output=embed" 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
        <div className="contact-info-container reveal-up">
          <h2 className="section-title" style={{ textAlign: 'left' }}>Contáctanos</h2>
          
          <div className="contact-detail">
            <FaMapMarkerAlt className="icon" />
            <div>
              <h4>Dirección</h4>
              <p>Lázaro Cárdenas 2224 Piso 4<br />Col. Zona Loma Larga Oriente<br />San Pedro Garza García, N.L.<br />C.P. 66266</p>
            </div>
          </div>
          
          <div className="contact-detail">
            <FaPhoneAlt className="icon" />
            <div>
              <h4>Teléfono</h4>
              <p>81 2197 8206</p>
            </div>
          </div>

          <div className="contact-detail">
            <FaWhatsapp className="icon" />
            <div>
              <h4>WhatsApp</h4>
              <p>81 2197 8206</p>
            </div>
          </div>

          <div className="contact-detail">
            <FaEnvelope className="icon" />
            <div>
              <h4>Correo</h4>
              <p>materialesyacerosfranc@gmail.com</p>
            </div>
          </div>

          <div className="contact-detail">
            <FaClock className="icon" />
            <div>
              <h4>Horario</h4>
              <p>Lunes a Viernes<br />9:00 AM – 5:30 PM</p>
            </div>
          </div>

          <div className="contact-actions">
            <a href="tel:8121978206" className="btn btn-primary btn-full">
              <FaPhoneAlt /> Llamar
            </a>
            <a href="https://wa.me/528121978206" target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-full">
              <FaWhatsapp /> Enviar WhatsApp
            </a>
            <a href="mailto:materialesyacerosfranc@gmail.com" className="btn btn-outline btn-full">
              <FaEnvelope /> Enviar Correo
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-top">
          <div>
            <div className="footer-logo" style={{ marginBottom: '1rem' }}>
              <Logo width={250} />
            </div>
            <p className="footer-desc">
              Distribución y venta de acero y materiales de construcción. Soluciones de calidad para tu proyecto industrial o civil.
            </p>
          </div>
          
          <div>
            <h4>Enlaces Rápidos</h4>
            <ul className="footer-links">
              <li><a href="#inicio">Inicio</a></li>
              <li><a href="#nosotros">Quiénes Somos</a></li>
              <li><a href="#productos">Productos</a></li>
              <li><a href="#servicios">Servicios</a></li>
            </ul>
          </div>

          <div>
            <h4>Contacto</h4>
            <ul className="footer-links" style={{ color: 'var(--color-text-light)' }}>
              <li style={{ marginBottom: '10px', lineHeight: '1.5' }}>Lázaro Cárdenas 2224 Piso 4<br/>Col. Zona Loma Larga Oriente<br/>San Pedro Garza García, N.L.<br/>C.P. 66266</li>
              <li style={{ marginBottom: '10px' }}>Tel: (81) 2197-8206</li>
              <li>Email: materialesyacerosfranc@gmail.com</li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Materiales y Aceros Franc S.A. de C.V. Todos los derechos reservados. | Aviso de Privacidad</p>
        </div>
      </footer>
    </main>
  );
}
