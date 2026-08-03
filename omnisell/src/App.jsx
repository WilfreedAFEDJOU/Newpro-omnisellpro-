import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Clock, CheckCircle, Package, Truck, MapPin, X, ShieldCheck, Box, ChevronDown, Activity, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Composant Logo Chic
const Logo = () => (
  <div className="flex items-center gap-3">
    <div className="bg-primary text-white p-2 rounded-xl shadow-md border border-primary/20">
      <Box size={24} strokeWidth={2.5} />
    </div>
    <span className="font-bold text-2xl md:text-3xl tracking-tighter uppercase font-sans text-primary">
      OMNISELL.
    </span>
  </div>
);

// Formulaire WhatsApp
const QuoteModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    nom: '', tel: '', email: '', depart: '', destination: '', details: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `*Nouvelle demande de devis Omnisell*%0A%0A*Nom :* ${formData.nom}%0A*Téléphone :* ${formData.tel}%0A*Email :* ${formData.email}%0A*Départ :* ${formData.depart}%0A*Destination :* ${formData.destination}%0A*Détails du colis :* ${formData.details}`;
    const whatsappUrl = `https://wa.me/2290148715706?text=${message}`;
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-foreground/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      <div className="bg-white rounded-[2rem] w-full max-w-xl p-6 md:p-8 relative z-10 shadow-2xl animate-[fadeIn_0.3s_ease-out] max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-6 right-6 text-foreground/40 hover:text-foreground transition-colors bg-blueLight rounded-full p-2">
          <X size={20} />
        </button>
        <h2 className="text-2xl md:text-3xl font-serif italic font-bold text-primary mb-2">Demander un dévis</h2>
        <p className="text-foreground/70 mb-6 font-sans text-sm">Remplissez ce formulaire. Vous serez redirigé vers WhatsApp pour finaliser la demande directement avec notre équipe.</p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-primary uppercase tracking-wider mb-1">Nom complet</label>
              <input type="text" name="nom" onChange={handleChange} className="w-full bg-blueLight/50 border border-transparent rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:bg-white transition-all text-sm font-medium text-foreground" required placeholder="Jean Dupont" />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-primary uppercase tracking-wider mb-1">Téléphone</label>
              <input type="tel" name="tel" onChange={handleChange} className="w-full bg-blueLight/50 border border-transparent rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:bg-white transition-all text-sm font-medium text-foreground" required placeholder="+229 XX XX XX XX" />
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-bold text-primary uppercase tracking-wider mb-1">Email</label>
            <input type="email" name="email" onChange={handleChange} className="w-full bg-blueLight/50 border border-transparent rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:bg-white transition-all text-sm font-medium text-foreground" required placeholder="jean@exemple.com" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-blueLight">
            <div>
              <label className="block text-[10px] font-bold text-primary uppercase tracking-wider mb-1">Point de départ</label>
              <div className="relative">
                <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary/50" />
                <input type="text" name="depart" onChange={handleChange} className="w-full bg-blueLight/50 border border-transparent rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-primary focus:bg-white transition-all text-sm font-medium text-foreground" placeholder="Ville, Quartier..." required />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-primary uppercase tracking-wider mb-1">Destination</label>
              <div className="relative">
                <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-accent/50" />
                <input type="text" name="destination" onChange={handleChange} className="w-full bg-blueLight/50 border border-transparent rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-primary focus:bg-white transition-all text-sm font-medium text-foreground" placeholder="Ville, Quartier..." required />
              </div>
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-bold text-primary uppercase tracking-wider mb-1">Détails du colis</label>
            <div className="relative">
              <Package size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary/50" />
              <input type="text" name="details" onChange={handleChange} className="w-full bg-blueLight/50 border border-transparent rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-primary focus:bg-white transition-all text-sm font-medium text-foreground" placeholder="Type (documents, fragile...), Poids estimé" required />
            </div>
          </div>
          <button type="submit" className="w-full bg-primary text-white font-bold py-4 rounded-xl mt-6 hover:bg-accent transition-colors duration-300 shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
            Envoyer <ArrowRight size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

// Magnetic Button Component
const Button = ({ children, className = '', ...props }) => (
  <button className={`magnetic-btn bg-primary text-background px-4 md:px-6 py-2 md:py-3 rounded-full font-bold flex items-center gap-2 shadow-lg hover:shadow-xl ${className}`} {...props}>
    <span className="magnetic-btn-content flex items-center gap-2">{children}</span>
  </button>
);

const Navbar = ({ onOpenModal }) => {
  const navRef = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top -50',
        end: 99999,
        toggleClass: { className: 'nav-scrolled', targets: navRef.current },
        onUpdate: (self) => {
          if (self.progress > 0) {
            gsap.to(navRef.current, { backgroundColor: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(16px)', border: '1px solid rgba(0, 123, 255, 0.1)', boxShadow: '0 4px 30px rgba(0, 0, 0, 0.05)', duration: 0.3 });
          } else {
            gsap.to(navRef.current, { backgroundColor: 'transparent', backdropFilter: 'blur(0px)', border: '1px solid transparent', boxShadow: 'none', duration: 0.3 });
          }
        }
      });
    }, navRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed top-4 md:top-6 left-0 right-0 z-50 flex justify-center px-4">
      <nav ref={navRef} className="flex items-center justify-between px-4 md:px-8 py-3 md:py-4 rounded-[3rem] w-full max-w-5xl transition-all">
        <Logo />
        <div className="hidden lg:flex gap-8 font-medium font-sans text-foreground">
          <a href="#features" className="hover:text-primary transition-colors">Services</a>
          <a href="#protocol" className="hover:text-primary transition-colors">Processus</a>
          <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
        </div>
        <div className="flex items-center gap-2">
          {/* Bouton plus gros sur mobile comme demandé */}
          <Button onClick={onOpenModal} className="bg-primary text-white text-sm md:text-base px-5 md:px-8 py-3 whitespace-nowrap shadow-xl">
            Demander un dévis
          </Button>
        </div>
      </nav>
    </div>
  );
};

const Hero = ({ onOpenModal }) => {
  const container = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-elem', {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.2
      });
      gsap.from('.hero-img', {
        x: 40,
        opacity: 0,
        duration: 1.5,
        ease: 'power3.out',
        delay: 0.5
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative pt-32 pb-16 px-6 md:px-16 min-h-[90dvh] flex items-center bg-blueLight overflow-hidden rounded-b-[4rem]">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10 mt-8 md:mt-0">
        <div className="text-foreground text-center md:text-left">
          <div className="hero-elem inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full text-xs md:text-sm font-bold text-primary mb-6 shadow-sm border border-primary/10">
            <CheckCircle size={16} className="text-accent" /> Livraison Gratuite Disponible
          </div>
          <h1 className="hero-elem text-5xl md:text-7xl lg:text-8xl leading-none mb-6">
            <span className="font-sans font-bold block mb-2 tracking-tight text-foreground">Omnisell est la</span>
            <span className="font-serif italic text-primary tracking-tighter leading-[0.9] block pb-2">Logistique.</span>
          </h1>
          <p className="hero-elem text-lg md:text-2xl mb-10 max-w-lg text-foreground/70 font-mono mx-auto md:mx-0">
            Service de livraison professionnel au Bénin. Rapide, fiable et transparent.
          </p>
          <div className="hero-elem flex justify-center md:justify-start gap-4">
            <Button onClick={onOpenModal} className="text-base md:text-lg px-8 py-4 bg-primary text-white">Demander un dévis <ArrowRight size={20} /></Button>
          </div>
        </div>

        <div className="relative h-[400px] md:h-[600px] w-full rounded-[3rem] overflow-hidden hero-img shadow-2xl bg-[#009EDB]">
          <img src="/driver.png" alt="Livreur Omnisell" className="object-cover object-center w-full h-full" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
          <div className="hidden absolute inset-0 bg-primary flex-col items-center justify-center text-white text-center p-8">
            <p className="font-mono mb-4 text-accent">L'image a été configurée !</p>
            <p className="font-sans font-bold text-lg md:text-2xl">Placez l'image que vous m'avez envoyée dans le dossier <code className="bg-white/20 px-2 rounded">public/</code> et nommez-la <code className="bg-white/20 px-2 rounded">driver.png</code></p>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Features Bento Grid Redesign ---
const Features = () => {
  return (
    <section id="features" className="py-32 px-6 md:px-16 max-w-7xl mx-auto relative z-20">
      <div className="mb-16 text-center md:text-left">
        <h2 className="text-4xl md:text-5xl font-sans font-bold text-primary mb-4 tracking-tight">Nos Avantages</h2>
        <p className="text-foreground/70 font-mono text-sm md:text-base">Une logistique conçue pour la performance et la fiabilité.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">

        {/* Card 1 : Livraison Rapide (Span 7) */}
        <div className="lg:col-span-7 bg-white rounded-[2rem] border border-blueLight shadow-xl overflow-hidden flex flex-col relative group">
          <div className="p-8 md:p-10 z-10 relative">
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent font-bold px-3 py-1 rounded-full text-xs mb-6 uppercase tracking-wider">
              <Clock size={14} /> Ultra-Rapide
            </div>
            <h3 className="text-3xl md:text-4xl mb-4 font-serif italic text-primary font-bold">Livraison express</h3>
            <p className="text-foreground/70 font-sans text-base max-w-md">Délais raccourcis et optimisation des trajets. Profitez de notre offre exclusive de <strong className="text-primary font-bold">livraison gratuite</strong> sous conditions pour vos volumes réguliers.</p>
          </div>

          <div className="relative h-64 mt-auto w-full bg-blueLight/30 overflow-hidden border-t border-blueLight/50">
            {/* Visual: Animated route map */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,123,255,0.05)_2px,transparent_2px)] bg-[size:20px_20px]"></div>
            <div className="absolute top-1/2 left-0 w-full h-[2px] bg-primary/20 -translate-y-1/2">
              <div className="h-full bg-primary w-1/2 animate-[dash_3s_ease-in-out_infinite_alternate] relative shadow-[0_0_15px_rgba(0,123,255,0.5)]">
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-primary rounded-full shadow-lg flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full animate-ping"></div>
                </div>
              </div>
            </div>
            <div className="absolute bottom-6 left-8 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-xl shadow-sm border border-white flex items-center gap-3">
              <Truck size={20} className="text-primary" />
              <div>
                <p className="text-[10px] text-foreground/50 font-bold uppercase">Temps estimé</p>
                <p className="text-sm font-mono font-bold text-primary">45 min</p>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2 : Service Professionnel (Span 5) */}
        <div className="lg:col-span-5 bg-primary text-white rounded-[2rem] shadow-xl overflow-hidden flex flex-col relative group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors duration-500"></div>
          <div className="p-8 md:p-10 z-10 relative h-full flex flex-col">
            <div className="inline-flex items-center gap-2 bg-white/10 font-bold px-3 py-1 rounded-full text-xs mb-6 uppercase tracking-wider backdrop-blur-sm">
              <Star size={14} className="text-accent" /> Excellence
            </div>
            <h3 className="text-3xl md:text-4xl mb-4 font-serif italic font-bold">Service professionnel</h3>
            <p className="text-white/80 font-sans text-base mb-8">Des équipes formées et un traitement rigoureux pour chaque expédition. Votre image de marque est respectée jusqu'au client final.</p>

            {/* Visual: Status Dashboard */}
            <div className="mt-auto bg-[#0A1020] rounded-2xl p-5 border border-white/10 shadow-inner">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-white/50">Statut Réseau</span>
                <span className="flex items-center gap-1.5 text-xs font-bold text-green-400 bg-green-400/10 px-2 py-0.5 rounded text-green-400"><div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></div> Opérationnel</span>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1 font-bold"><span>Fiabilité</span><span className="text-accent">99.8%</span></div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden"><div className="h-full bg-accent w-[99.8%]"></div></div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1 font-bold"><span>Satisfaction</span><span className="text-accent">4.9/5</span></div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden"><div className="h-full bg-accent w-[98%]"></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3 : Suivi Temps Réel (Span 12) */}
        <div className="lg:col-span-12 bg-white rounded-[2rem] border border-blueLight shadow-xl overflow-hidden flex flex-col md:flex-row relative group">
          <div className="p-8 md:p-10 md:w-1/2 z-10 relative flex flex-col justify-center border-b md:border-b-0 md:border-r border-blueLight">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary font-bold px-3 py-1 rounded-full text-xs mb-6 uppercase tracking-wider w-max">
              <Activity size={14} /> Transparence
            </div>
            <h3 className="text-3xl md:text-4xl mb-4 font-serif italic text-primary font-bold">Suivi du temps réel</h3>
            <p className="text-foreground/70 font-sans text-base">Un contrôle absolu sur vos expéditions. Ne perdez jamais la trace de vos colis grâce à notre interface de suivi mise à jour instantanément.</p>
          </div>

          <div className="p-8 md:p-10 md:w-1/2 bg-blueLight/20 relative flex items-center justify-center">
            {/* Visual: Tracking timeline mockup */}
            <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-sm border border-blueLight">
              <div className="flex justify-between items-center mb-6 border-b border-blueLight/50 pb-4">
                <span className="font-mono text-xs font-bold text-foreground/50">SUIVI #OM-7892</span>
                <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-1 rounded">AUJOURD'HUI</span>
              </div>
              <div className="relative pl-6 space-y-6">
                {/* Timeline line */}
                <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-blueLight"></div>

                <div className="relative z-10 flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-[0_0_0_4px_white]">
                    <CheckCircle size={12} className="text-white" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-foreground">Colis récupéré</h5>
                    <p className="text-xs text-foreground/50 font-mono">08:30 - Cotonou</p>
                  </div>
                </div>

                <div className="relative z-10 flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0 shadow-[0_0_0_4px_white]">
                    <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-foreground">En cours d'acheminement</h5>
                    <p className="text-xs text-primary font-mono font-bold">Arrivée estimée: 14:15</p>
                  </div>
                </div>

                <div className="relative z-10 flex items-start gap-4 opacity-40">
                  <div className="w-6 h-6 rounded-full bg-blueLight border-2 border-white flex items-center justify-center shrink-0 shadow-[0_0_0_4px_white]">
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-foreground">Livré au destinataire</h5>
                    <p className="text-xs text-foreground/50 font-mono">En attente</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

const Philosophy = () => {
  const container = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.ph-line', {
        scrollTrigger: { trigger: container.current, start: 'top 70%' },
        y: 40, opacity: 0, stagger: 0.15, duration: 1, ease: 'power3.out'
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative py-32 md:py-48 px-6 md:px-16 bg-primary text-white overflow-hidden rounded-[3rem] mx-4 mb-32 shadow-2xl">
      <div className="absolute inset-0 opacity-[0.05]">
        <img src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover grayscale" alt="Texture" />
      </div>
      <div className="relative z-10 max-w-5xl mx-auto text-center md:text-left">
        <p className="ph-line text-lg md:text-2xl font-mono text-white/70 mb-8 max-w-2xl mx-auto md:mx-0">
          La plupart des services logistiques se concentrent sur : le simple déplacement de colis d'un point A à un point B.
        </p>
        <p className="ph-line text-3xl md:text-6xl font-sans font-bold leading-tight">
          Nous nous concentrons sur : <br />
          <span className="font-serif italic text-5xl md:text-8xl text-accent block mt-4 tracking-tighter">l'efficacité à chaque instant.</span>
        </p>
      </div>
    </section>
  );
};

const IconAcquisition = () => (
  <div className="w-full h-full bg-gradient-to-br from-blueLight to-white p-6 md:p-8 flex flex-col justify-center items-center relative overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,123,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
    <div className="relative z-10 mb-6 group">
      <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-xl border border-blueLight relative transform group-hover:-translate-y-2 transition-transform duration-500">
        <Package className="text-primary" size={64} strokeWidth={1.5} />
      </div>
    </div>
    <div className="relative z-10 text-center">
      <h4 className="font-bold text-xl md:text-2xl mb-2 text-primary">Colis Sécurisé</h4>
      <p className="text-foreground/50 text-xs md:text-sm font-mono bg-blueLight px-4 py-1 rounded-full inline-block">ID: #OMNI-8942</p>
    </div>
  </div>
);

const IconAcheminement = () => (
  <div className="w-full h-full bg-[#0F172A] p-6 md:p-8 flex flex-col justify-center items-center relative overflow-hidden">
    <div className="absolute w-[200%] h-full bg-[repeating-linear-gradient(45deg,transparent,transparent_20px,rgba(255,255,255,0.02)_20px,rgba(255,255,255,0.02)_40px)] animate-[scan_20s_linear_infinite]"></div>
    <div className="relative z-10 mb-6 group">
      <div className="absolute inset-0 bg-accent/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
      <div className="bg-white/10 backdrop-blur-md p-6 md:p-8 rounded-3xl shadow-xl border border-white/10 relative transform group-hover:scale-105 transition-transform duration-500">
        <Truck className="text-white" size={64} strokeWidth={1.5} />
      </div>
    </div>
    <div className="relative z-10 w-full max-w-[250px] mx-auto">
      <div className="flex justify-between text-[10px] text-white/50 font-mono tracking-widest mb-2">
        <span>DÉPART</span>
        <span>ARRIVÉE</span>
      </div>
      <div className="h-2 bg-white/10 rounded-full w-full relative overflow-hidden shadow-inner">
        <div className="absolute left-0 top-0 h-full bg-accent w-1/2 animate-[dash_2s_ease-in-out_infinite_alternate] shadow-[0_0_10px_#FFC107]"></div>
      </div>
    </div>
  </div>
);

const IconLivraison = () => (
  <div className="w-full h-full bg-gradient-to-br from-primary to-[#0056b3] p-6 md:p-8 flex flex-col justify-center items-center relative text-white overflow-hidden">
    <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
    <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full blur-3xl"></div>
    <div className="relative z-10 flex flex-col items-center w-full">
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-accent rounded-full animate-ping opacity-40"></div>
        <div className="bg-white p-6 md:p-8 rounded-full shadow-2xl relative z-10 border-4 border-white/20 bg-clip-padding">
          <CheckCircle className="text-accent" size={56} strokeWidth={2.5} />
        </div>
      </div>
      <h4 className="font-bold text-2xl md:text-3xl mb-3 text-center">Livraison Réussie</h4>
      <div className="flex items-center gap-2 bg-black/20 px-5 py-2 rounded-full border border-white/10 backdrop-blur-sm">
        <ShieldCheck size={16} className="text-accent" />
        <p className="text-white/90 text-xs md:text-sm font-mono">Signature validée</p>
      </div>
    </div>
  </div>
);

const ProtocolCard = ({ step, title, desc, icon, index }) => (
  <div className="protocol-card w-full h-[100vh] flex items-center justify-center sticky top-0" style={{ zIndex: index }}>
    <div className="card-inner bg-white w-full max-w-6xl p-6 md:p-12 lg:p-20 rounded-[3rem] shadow-[0_20px_50px_rgba(0,123,255,0.08)] border border-blueLight flex flex-col md:flex-row items-center gap-8 lg:gap-20 mx-4">
      <div className="flex-1 text-center md:text-left">
        <span className="font-mono text-accent text-lg md:text-2xl mb-4 md:mb-6 inline-block font-bold bg-accent/10 px-4 py-1 rounded-lg">Étape {step}</span>
        <h3 className="font-sans font-bold text-3xl md:text-5xl lg:text-6xl text-primary mb-4 md:mb-6 tracking-tight">{title}</h3>
        <p className="text-foreground/70 font-sans text-base md:text-xl leading-relaxed">{desc}</p>
      </div>
      <div className="w-full md:w-[400px] h-[300px] md:h-[400px] bg-blueLight rounded-[2rem] flex items-center justify-center relative overflow-hidden border border-primary/10 shadow-inner">
        {icon}
      </div>
    </div>
  </div>
);

const Protocol = () => {
  const container = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card');
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        ScrollTrigger.create({
          trigger: card, start: 'top top', endTrigger: '.protocol-container', end: 'bottom bottom', pin: true, pinSpacing: false,
        });
        gsap.to(card.querySelector('.card-inner'), {
          scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top top', scrub: true },
          scale: 0.9, filter: 'blur(10px)', opacity: 0.5,
        });
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section id="protocol" ref={container} className="protocol-container relative pb-32">
      <ProtocolCard
        index={1} step="01" title="Acquisition"
        desc="Réception et traitement sécurisé de vos colis. Chaque élément est indexé dans notre système avec précision."
        icon={<IconAcquisition />}
      />
      <ProtocolCard
        index={2} step="02" title="Acheminement"
        desc="Transport optimisé avec un suivi biométrique continu. Notre réseau assure une logistique sans faille à travers le Bénin."
        icon={<IconAcheminement />}
      />
      <ProtocolCard
        index={3} step="03" title="Livraison"
        desc="Remise en main propre garantie et Livraison gratuite sous conditions, avec signature digitale et validation en temps réel."
        icon={<IconLivraison />}
      />
    </section>
  );
};

// --- Nouvelle section FAQ (Fonctionnalité pertinente ajoutée) ---
const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    { q: "Quels sont vos délais de livraison au Bénin ?", a: "Nos délais varient entre 2h et 24h selon la formule choisie (Express ou Standard) et la distance entre le point de départ et la destination." },
    { q: "Comment bénéficier de la livraison gratuite ?", a: "La livraison gratuite s'applique pour toute expédition groupée ou pour les contrats partenaires ayant un volume mensuel défini. Contactez notre équipe commerciale pour en savoir plus." },
    { q: "Puis-je suivre mon colis en temps réel ?", a: "Absolument. Dès l'indexation de votre colis, un lien de suivi avec positionnement en direct vous est fourni pour suivre l'acheminement." },
    { q: "Quels types de colis acceptez-vous ?", a: "Nous transportons tout type de colis : documents confidentiels, matériel fragile, électronique, colis standards, jusqu'à un poids de 50kg." },
  ];

  return (
    <section id="faq" className="py-32 px-6 md:px-16 max-w-4xl mx-auto relative z-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-sans font-bold text-primary mb-4 tracking-tight">Foire aux questions</h2>
        <p className="text-foreground/70 font-mono text-sm md:text-base">Tout ce que vous devez savoir sur nos services logistiques.</p>
      </div>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="bg-white border border-blueLight rounded-2xl overflow-hidden shadow-sm transition-all duration-300">
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full px-6 py-5 flex items-center justify-between font-bold text-left text-primary hover:bg-blueLight/30 transition-colors"
            >
              <span className="text-lg md:text-xl pr-4">{faq.q}</span>
              <ChevronDown className={`transform transition-transform duration-300 flex-shrink-0 ${openIndex === index ? 'rotate-180' : ''}`} size={24} />
            </button>
            <div className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-48 py-4 opacity-100' : 'max-h-0 py-0 opacity-0'}`}>
              <p className="text-foreground/70 font-sans leading-relaxed">{faq.a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const CTASection = ({ onOpenModal }) => (
  <section className="py-32 px-4 md:px-8 flex justify-center">
    <div className="bg-primary text-white w-full max-w-5xl rounded-[3rem] p-10 md:p-24 text-center relative overflow-hidden shadow-2xl mx-4">
      <div className="absolute top-[-50%] left-[-10%] w-96 h-96 bg-accent/40 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-50%] right-[-10%] w-96 h-96 bg-white/10 rounded-full blur-[100px]" />
      <h2 className="relative z-10 text-4xl md:text-6xl lg:text-7xl font-bold font-serif italic mb-6">Prêt à expédier ?</h2>
      <p className="relative z-10 text-base md:text-xl font-mono text-white/80 mb-12 max-w-xl mx-auto">Intégrez la logistique nouvelle génération au Bénin.</p>
      <Button onClick={onOpenModal} className="relative z-10 mx-auto text-lg md:text-xl px-8 md:px-10 py-4 md:py-5 bg-white text-primary hover:bg-accent hover:text-white border border-transparent transition-colors duration-300">
        Demander un dévis <ArrowRight className="ml-2" />
      </Button>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-[#0F172A] text-white pt-24 pb-12 px-6 md:px-16 rounded-t-[4rem] relative overflow-hidden z-20">
    <div className="absolute inset-0 bg-gradient-to-b from-[#1E293B] to-[#0F172A] z-[-1]"></div>
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-24 relative z-10">
      <div className="md:col-span-2">
        <Logo />
        <p className="font-mono text-sm text-white/50 max-w-xs leading-relaxed mt-6">Service de livraison premium au Bénin. L'efficacité à chaque instant pour vos colis.</p>
      </div>
      <div>
        <h4 className="font-bold font-sans mb-6 text-white">Navigation</h4>
        <ul className="space-y-4 font-mono text-sm text-white/60">
          <li><a href="#features" className="hover:text-accent transition-colors">Services</a></li>
          <li><a href="#protocol" className="hover:text-accent transition-colors">Processus</a></li>
          <li><a href="#faq" className="hover:text-accent transition-colors">FAQ</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold font-sans mb-6 text-white">Légal</h4>
        <ul className="space-y-4 font-mono text-sm text-white/60">
          <li><a href="#" className="hover:text-accent transition-colors">Mentions légales</a></li>
          <li><a href="#" className="hover:text-accent transition-colors">Confidentialité</a></li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 relative z-10">
      <p className="font-mono text-xs text-white/40">© 2026 Omnisell. Tous droits réservés.</p>
      <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/10">
        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        <span className="font-mono text-[10px] tracking-widest uppercase text-white/70">Système Opérationnel</span>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="bg-background text-foreground min-h-screen font-sans selection:bg-accent/30 selection:text-foreground overflow-x-hidden">
      <Navbar onOpenModal={() => setIsModalOpen(true)} />
      <main>
        <Hero onOpenModal={() => setIsModalOpen(true)} />
        <Features />
        <Philosophy />
        <Protocol />
        <FAQSection />
        <CTASection onOpenModal={() => setIsModalOpen(true)} />
      </main>
      <Footer />
      <QuoteModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
