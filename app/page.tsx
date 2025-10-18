"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import AOS from "aos";
import 'aos/dist/aos.css';

const QuiSommesNous = ({ lang }) => {
  const slides = [
    {
      title: lang === "fr" ? "Qui sommes-nous ?" : "Who we are?",
      content: lang === "fr"
        ? [
            "Save Us est une association dédiée à l’éducation dans les zones de guerre.",
            "Créée en 2024 par Maéva Balla, notre objectif est de fournir un soutien éducatif et humanitaire aux enfants défavorisés.",
            "Nous croyons fermement que chaque enfant mérite une éducation et un avenir meilleur."
          ]
        : [
            "Save Us is an association dedicated to education in war zones.",
            "Created in 2024 by Maéva Balla, our goal is to provide educational and humanitarian support to disadvantaged children.",
            "We firmly believe that every child deserves an education and a better future."
          ]
    },
    {
      title: lang === "fr" ? "Objectifs" : "Goals",
      content: lang === "fr"
        ? ["Garantir l’accès à l’éducation, soutenir le développement personnel, et créer des programmes durables pour les communautés."]
        : ["Ensure access to education, support personal development, and create sustainable programs for communities."]
    },
    {
      title: lang === "fr" ? "Vision" : "Vision",
      content: lang === "fr"
        ? ["Construire un monde où chaque enfant, même dans les zones de conflit, peut apprendre et grandir en toute sécurité.", "Nous travaillons en partenariat avec les acteurs locaux et internationaux pour maximiser notre impact."]
        : ["Build a world where every child, even in conflict zones, can learn and grow safely.", "We work in partnership with local and international actors to maximize our impact."]
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 1000 });
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [lang]);

  return (
    <div className="bg-white p-6 rounded shadow-lg h-96 overflow-hidden relative">
      <div className="absolute top-0 left-0 right-0 h-full flex items-center justify-center">
        <div className="transition-all duration-700 text-center animate-fadeInUp">
          <h2 className="text-3xl font-bold mb-2 text-blue-900">{slides[currentSlide].title}</h2>
          {slides[currentSlide].content.map((line, idx) => (
            <p key={idx} className="text-gray-700">{line}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default function Page() {
  const [lang, setLang] = useState("fr");

  const actions = [
    {
      title: { fr: "Action 1", en: "Action 1" },
      desc: { fr: "Description de l'action 1.", en: "Description of action 1." },
      img: "/action1.jpg",
    },
    {
      title: { fr: "Action 2", en: "Action 2" },
      desc: { fr: "Description de l'action 2.", en: "Description of action 2." },
      img: "/action2.jpg",
    },
  ];

  const actuList = [
    {
      titleFr: "Éducation en crise au Cameroun",
      titleEn: "Education in Crisis in Cameroon",
      textFr: "Plus de 700 000 enfants et étudiants sont privés d'accès à l'éducation à cause de la crise anglophone. Des initiatives locales tentent de garantir un apprentissage sécurisé pour tous.",
      textEn: "Over 700,000 children and students are deprived of access to education due to the Anglophone crisis. Local initiatives are working to provide safe learning for everyone."
    },
    {
      titleFr: "Autonomisation des femmes",
      titleEn: "Empowering Women",
      textFr: "Des programmes de formation professionnelle sont déployés pour soutenir les jeunes femmes déplacées, leur offrant des compétences pour un futur meilleur.",
      textEn: "Professional training programs are deployed to support displaced young women, providing them with skills for a brighter future."
    },
    {
      titleFr: "Mobilisation pour l'éducation",
      titleEn: "Mobilization for Education",
      textFr: "L'éducation reste un levier crucial pour la paix et le développement en Afrique. Chaque initiative compte pour protéger les écoles et soutenir les enseignants.",
      textEn: "Education remains a crucial lever for peace and development in Africa. Every initiative counts to protect schools and support teachers."
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentActuIndex, setCurrentActuIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % actions.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const actuInterval = setInterval(() => {
      setCurrentActuIndex(prev => (prev + 1) % actuList.length);
    }, 4000);
    return () => clearInterval(actuInterval);
  }, []);

  const goToPrev = () => setCurrentIndex((prev) => (prev - 1 + actions.length) % actions.length);
  const goToNext = () => setCurrentIndex((prev) => (prev + 1) % actions.length);

  return (
    <div className="font-sans">

      {/* Header */}
      <header className="bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-400 text-white p-4 flex justify-between items-center shadow-md">
        <img src="/logo-saveus.jpg" alt="Logo Save Us" className="h-12" />
        <div className="flex items-center gap-4">
          <nav className="flex gap-2">
            <Link href="/don" className="button-gradient">{lang === "fr" ? "Faire un don" : "Donate"}</Link>
            <Link href="/benevole" className="button-gradient">{lang === "fr" ? "Devenir bénévole" : "Become a volunteer"}</Link>
          </nav>
          <button
            onClick={() => setLang(lang === "fr" ? "en" : "fr")}
            className="bg-white text-blue-900 px-3 py-1 rounded text-sm font-semibold hover:scale-105 transition"
          >
            {lang === "fr" ? "English" : "Français"}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative text-center py-32 text-white bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-400">
        <div className="absolute inset-0 bg-cover bg-center z-[-1]" style={{ backgroundImage: "url('/photo2.jpeg')" }}></div>
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-cyan-200 drop-shadow-lg animate-pulse">
            {lang === "fr"
              ? "Soutenir l'éducation dans les zones de guerre n'est pas un simple geste de bonté; c'est semer l'avenir pour tous"
              : "Supporting education in war zones is not just an act of kindness; it's sowing the future for all"}
          </h1>
          <p className="text-xl mb-8 animate-fadeInUp">
            {lang === "fr"
              ? "Ensemble, nous faisons la différence pour ceux qui en ont besoin."
              : "Together, we make a difference for those in need."}
          </p>
          <div className="flex justify-center gap-4 animate-fadeInUp">
            <Link href="/don" className="button-gradient">{lang === "fr" ? "Faire un don" : "Donate"}</Link>
            <Link href="/benevole" className="button-gradient">{lang === "fr" ? "Devenir bénévole" : "Become a volunteer"}</Link>
          </div>
        </div>
      </section>

      {/* Section Nos actions + Qui sommes-nous slider */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {/* Slider Nos actions à gauche */}
          <div className="md:col-span-2" data-aos="fade-right">
            <h2 className="text-3xl font-bold mb-8 text-blue-900">{lang === "fr" ? "Nos actions" : "Our actions"}</h2>
            <div className="relative overflow-hidden rounded shadow-lg h-96">
              {actions.map((action, index) => (
                <div
                  key={index}
                  className={`absolute top-0 left-0 w-full h-full transition-all duration-1000 ease-in-out transform ${
                    index === currentIndex
                      ? "opacity-100 scale-100 z-10"
                      : "opacity-0 scale-90 z-0"
                  } hover:scale-105 hover:rotate-1`}
                >
                  <img
                    src={action.img}
                    alt={action.title.fr}
                    className="w-full h-full object-contain rounded"
                  />
                  <div className="absolute bottom-0 w-full bg-white bg-opacity-90 p-4 text-center">
                    <h3 className="font-bold text-xl mb-2">{lang === "fr" ? action.title.fr : action.title.en}</h3>
                    <p>{lang === "fr" ? action.desc.fr : action.desc.en}</p>
                  </div>
                </div>
              ))}
              {/* Flèches */}
              <button
                onClick={goToPrev}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-70 p-2 rounded-full hover:bg-opacity-90 transition"
              >
                &#10094;
              </button>
              <button
                onClick={goToNext}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-70 p-2 rounded-full hover:bg-opacity-90 transition"
              >
                &#10095;
              </button>
              {/* Points */}
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-2">
                {actions.map((_, idx) => (
                  <span
                    key={idx}
                    className={`w-3 h-3 rounded-full cursor-pointer transition ${
                      idx === currentIndex ? "bg-blue-600 scale-125" : "bg-gray-400"
                    }`}
                    onClick={() => setCurrentIndex(idx)}
                  ></span>
                ))}
              </div>
            </div>
          </div>

          {/* Qui sommes-nous slider à droite */}
          <div data-aos="fade-left">
            <QuiSommesNous lang={lang} />
          </div>
        </div>
      </section>

      {/* Actu Section Horizontal */}
      <section className="py-16 px-4 bg-blue-50" data-aos="fade-up">
        <h2 className="text-3xl font-bold mb-8 text-blue-900 text-center">{lang === "fr" ? "Actu" : "News"}</h2>
        <div className="overflow-hidden max-w-6xl mx-auto">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${currentActuIndex * 100}%)` }}
          >
            {actuList.map((actu, index) => (
              <div key={index} className="flex-shrink-0 w-full p-6">
                <div className="bg-white p-6 rounded shadow hover:shadow-lg transition h-64 flex flex-col justify-between">
                  <h3 className="font-bold text-xl mb-2">{lang === "fr" ? actu.titleFr : actu.titleEn}</h3>
                  <p className="text-gray-700">{lang === "fr" ? actu.textFr : actu.textEn}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact + Partenaires */}
      <section className="py-16 px-4 text-center bg-gradient-to-r from-cyan-100 to-blue-50" data-aos="fade-up">
        <h2 className="text-3xl font-bold mb-4 text-blue-900">{lang === "fr" ? "Contact" : "Contact"}</h2>
        <p className="mb-4">
          {lang === "fr" ? "Vous pouvez nous écrire à : " : "You can write to us at: "}
          <a href="mailto:save.us.cm@gmail.com" className="text-blue-600 font-semibold">
            save.us.cm@gmail.com
          </a>
          <span className="ml-4 relative group cursor-pointer text-blue-800 font-semibold">
            Éthique
            <span className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-white text-gray-800 text-sm p-2 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
              {lang === "fr" ? "Nous respectons les principes d'humanité, d'impartialité et de transparence dans toutes nos actions." : "We adhere to principles of humanity, impartiality, and transparency in all our actions."}
            </span>
          </span>
        </p>
        <div className="mt-6 flex justify-center gap-6 flex-wrap">
          <Link href="/partenaires" className="button-gradient">{lang === "fr" ? "Pour nos partenaires" : "For our partners"}</Link>
          <Link href="/devenir-partenaires" className="button-gradient">{lang === "fr" ? "Devenir partenaire" : "Become a partner"}</Link>
        </div>

        {/* Bulle partage */}
        <div className="mt-6">
          <button
            onClick={() => navigator.clipboard.writeText(window.location.href)}
            className="px-4 py-2 bg-gray-200 rounded-full hover:bg-gray-300 transition transform hover:scale-110 hover:rotate-3"
          >
            {lang === "fr" ? "Partager ce site" : "Share this site"}
          </button>
        </div>
      </section>

      {/* Footer réseaux sociaux */}
      <footer className="bg-blue-900 text-white p-6 text-center">
        <div className="flex justify-center gap-6 text-2xl">
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition flex items-center gap-2"
          >
            LinkedIn
          </a>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition flex items-center gap-2"
          >
            Instagram
          </a>
        </div>
      </footer>
    </div>
  );
}
