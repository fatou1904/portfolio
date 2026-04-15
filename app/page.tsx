'use client';
import { useState } from 'react';
import { Github, Linkedin, Download, Menu, X } from 'lucide-react';
import Image from 'next/image';
import Me from '@/assets/me.jpg';
import Java from '@/assets/java.png';
import Python from '@/assets/python.jpeg';
import Js from '@/assets/js.png';
import Next from '@/assets/next.png';
import ReactImg from '@/assets/react.png';
import Flutter from '@/assets/flutter.png';
import Tailwind from '@/assets/tailwind.png';
import Django from '@/assets/django.png';
import Yonu from '@/assets/yonu.jpg';
import Fintrack from '@/assets/fintrack.jpg';
import Weather from '@/assets/dakar_details.png';

const skills = [
  { name: 'Java', img: Java },
  { name: 'Python', img: Python },
  { name: 'JavaScript', img: Js },
  { name: 'Next.js', img: Next },
  { name: 'React', img: ReactImg },
  { name: 'Flutter', img: Flutter },
  { name: 'Tailwind', img: Tailwind },
  { name: 'Django', img: Django },
];

const projects = [
  { name: 'Bridge +', img: Yonu, desc: 'Application mobile développée avec Next js', tags: ['Next JS', 'Mobile'] },
  { name: 'Fintrack', img: Fintrack, desc: 'Suivi financier personnel en temps réel', tags: ['Next.js', 'Django'] },
  { name: 'Weather App', img: Weather, desc: 'Météo de Dakar en temps réel', tags: ['React', 'API'] },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-800">

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-base font-semibold text-slate-900">Ndeye Fatou Faye</h1>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm text-slate-500">
            <a href="#apropos" className="hover:text-slate-900 transition-colors">À propos</a>
            <a href="#competences" className="hover:text-slate-900 transition-colors">Compétences</a>
            <a href="#projets" className="hover:text-slate-900 transition-colors">Projets</a>
            <a href="#contact" className="hover:text-slate-900 transition-colors">Contact</a>
          </nav>

          {/* Mobile hamburger */}
          <button className="md:hidden text-slate-500" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-slate-100 px-6 py-4 flex flex-col gap-4 text-sm text-slate-600 bg-white">
            {['À propos', 'Compétences', 'Projets', 'Contact'].map((item, i) => (
              <a key={i}
                href={`#${item.toLowerCase().replace('à', 'a').replace(' ', '')}`}
                onClick={() => setMenuOpen(false)}
                className="hover:text-slate-900 transition-colors">{item}</a>
            ))}
          </div>
        )}
      </header>

      <main className="max-w-5xl mx-auto px-6">

        {/* Hero */}
        <section className="flex flex-col-reverse md:flex-row items-center justify-between gap-10 py-20">
          <div className="space-y-4 text-center md:text-left">
            <p className="text-sm text-slate-400 uppercase tracking-widest">Bonjour, je suis</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 leading-tight">
              Ndeye Fatou<br />Faye
            </h1>
            <p className="text-lg text-slate-500">Développeuse Fullstack</p>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start pt-2">
              <a href="/cv.pdf" target="_blank"
                className="flex items-center gap-2 border border-slate-300 text-slate-700 text-sm px-4 py-2 rounded-full hover:border-slate-500 transition-colors">
                <Download size={14} /> CV
              </a>
              <a href="#contact"
                className="bg-slate-900 text-white text-sm font-medium px-4 py-2 rounded-full hover:bg-slate-700 transition-colors">
                Contact
              </a>
            </div>
            <div className="flex gap-4 justify-center md:justify-start pt-1">
              <a href="#" className="text-slate-400 hover:text-slate-700 transition-colors"><Github size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-slate-700 transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          <div className="flex-shrink-0">
            <Image src={Me} alt="Ndeye Fatou Faye" width={240} height={240}
              className="rounded-full object-cover border-4 border-slate-100 shadow-md" />
          </div>
        </section>

        <hr className="border-slate-100" />

        {/* À propos */}
        <section id="apropos" className="py-20 max-w-2xl">
          <p className="text-xs text-slate-400 uppercase tracking-widest mb-2">Qui suis-je</p>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">À propos</h2>
          <div className="space-y-4 text-slate-500 leading-relaxed">
            <p>Je suis <span className="text-slate-800 font-medium">Ndéye Fatou Faye</span>, développeuse passionnée spécialisée dans le développement d'applications web et mobiles.</p>
            <p>J'ai de l'expérience avec <span className="text-slate-800">Django, Python, Java EE, Next.js</span> et React, et j'aime concevoir des solutions performantes et centrées sur l'utilisateur.</p>
            <p>Actuellement étudiante en informatique, je m'intéresse à l'intelligence artificielle et souhaite devenir une ingénieure polyvalente et innovante.</p>
          </div>
        </section>

        <hr className="border-slate-100" />

        {/* Compétences */}
        <section id="competences" className="py-20">
          <p className="text-xs text-slate-400 uppercase tracking-widest mb-2">Mon stack</p>
          <h2 className="text-2xl font-bold text-slate-900 mb-8">Compétences</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {skills.map(skill => (
              <div key={skill.name}
                className="flex items-center gap-3 border border-slate-200 rounded-xl px-4 py-3 hover:border-slate-400 hover:shadow-sm transition-all">
                <div className="relative w-7 h-7 flex-shrink-0">
                  <Image src={skill.img} alt={skill.name} fill className="object-contain" />
                </div>
                <span className="text-sm text-slate-700">{skill.name}</span>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-slate-100" />

        {/* Projets */}
        <section id="projets" className="py-20">
          <p className="text-xs text-slate-400 uppercase tracking-widest mb-2">Mon travail</p>
          <h2 className="text-2xl font-bold text-slate-900 mb-8">Projets</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map(project => (
              <div key={project.name}
                className="border border-slate-200 rounded-2xl overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all group">
                <div className="relative h-40 overflow-hidden">
                  <Image src={project.img} alt={project.name} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-slate-900 mb-1">{project.name}</h3>
                  <p className="text-sm text-slate-500 mb-3">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-slate-100" />

        {/* Contact */}
        <section id="contact" className="py-20">
          <p className="text-xs text-slate-400 uppercase tracking-widest mb-2">Travaillons ensemble</p>
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Contact</h2>
          <p className="text-slate-500 mb-6">Vous avez un projet ? Je serais ravie d'en discuter.</p>
          <div className="flex flex-wrap gap-3">
            <a href="mailto:votre@email.com"
              className="bg-slate-900 text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-slate-700 transition-colors">
              Envoyer un email
            </a>
            <a href="#"
              className="flex items-center gap-2 border border-slate-300 text-slate-600 text-sm px-5 py-2.5 rounded-full hover:border-slate-500 transition-colors">
              <Github size={15} /> GitHub
            </a>
            <a href="#"
              className="flex items-center gap-2 border border-slate-300 text-slate-600 text-sm px-5 py-2.5 rounded-full hover:border-slate-500 transition-colors">
              <Linkedin size={15} /> LinkedIn
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-6 text-center text-sm text-slate-400">
        © 2025 Ndeye Fatou Faye
      </footer>
    </div>
  );
}