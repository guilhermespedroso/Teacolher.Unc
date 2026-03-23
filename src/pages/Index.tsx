import { useEffect, useRef } from "react";
import { Instagram, Heart, Users, BookOpen } from "lucide-react";

import balthasarImg from "@/assets/team/balthasar.png";
import carolinaImg from "@/assets/team/carolina.png";
import isabelaImg from "@/assets/team/isabela.png";
import lauraImg from "@/assets/team/laura.png";
import liviaImg from "@/assets/team/livia.png";
import mariaEduardaT12Img from "@/assets/team/maria_eduarda_t12.png";
import mariaEduardaT13Img from "@/assets/team/maria_eduarda_t13.png";
import mariaFernandaImg from "@/assets/team/maria_fernanda.png";
import mariaGabrielaImg from "@/assets/team/maria_gabriela.png";
import pauloImg from "@/assets/team/paulo.png";
import ronivaldoImg from "@/assets/team/ronivaldo.png";
import thaynaImg from "@/assets/team/thayna.png";

const INSTAGRAM_URL = "https://www.instagram.com/teacolher.unc";

const teamMembers = [
  { name: "Balthasar Pletsch", turma: "Turma 11", initials: "BP", color: "#E53935", photo: balthasarImg },
  { name: "Carolina Borges", turma: "Turma 11", initials: "CB", color: "#1E88E5", photo: carolinaImg },
  { name: "Isabela Greco", turma: "Turma 12", initials: "IG", color: "#43A047", photo: isabelaImg },
  { name: "Laura Jordana", turma: "Turma 12", initials: "LJ", color: "#F9A825", photo: lauraImg },
  { name: "Livia Alessandra", turma: "Turma 12", initials: "LA", color: "#E53935", photo: liviaImg },
  { name: "Maria Eduarda", turma: "Turma 12", initials: "ME", color: "#1E88E5", photo: mariaEduardaT12Img },
  { name: "Maria Eduarda", turma: "Turma 13", initials: "ME", color: "#43A047", photo: mariaEduardaT13Img },
  { name: "Maria Fernanda", turma: "Turma 12", initials: "MF", color: "#F9A825", photo: mariaFernandaImg },
  { name: "Maria Gabriela", turma: "Turma 12", initials: "MG", color: "#E53935", photo: mariaGabrielaImg },
  { name: "Paulo Vitor", turma: "Turma 12", initials: "PV", color: "#1E88E5", photo: pauloImg },
  { name: "Ronivaldo Emídio", turma: "Turma 12", initials: "RE", color: "#43A047", photo: ronivaldoImg },
  { name: "Thayna Guimarães", turma: "Turma 12", initials: "TG", color: "#F9A825", photo: thaynaImg },
];

const PuzzlePiece = ({ color, className }: { color: string; className?: string }) => (
  <svg viewBox="0 0 60 60" className={className} fill={color} xmlns="http://www.w3.org/2000/svg">
    <path d="M10 10 h15 c0-5 8-5 8 0 h17 v15 c5 0 5 8 0 8 v17 h-15 c0 5-8 5-8 0 h-17 v-15 c-5 0-5-8 0-8 z" />
  </svg>
);

const useScrollReveal = () => {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".scroll-reveal");
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);
};

export default function Index() {
  useScrollReveal();

  return (
    <div
      className="min-h-screen font-nunito"
      style={{ background: "linear-gradient(160deg, #1565C0 0%, #1976D2 50%, #1565C0 100%)" }}
    >
      {/* Watermark background text */}
      <div
        className="fixed inset-0 overflow-hidden pointer-events-none select-none z-0"
        aria-hidden="true"
      >
        {Array.from({ length: 12 }).map((_, row) => (
          <div key={row} className="flex whitespace-nowrap opacity-[0.06]" style={{ marginTop: row === 0 ? "2rem" : 0 }}>
            {Array.from({ length: 8 }).map((_, col) => (
              <span
                key={col}
                className="text-white font-black text-5xl tracking-widest px-8 py-6 block"
                style={{ letterSpacing: "0.3em" }}
              >
                TEACOLHER
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* Floating puzzle pieces decoration */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <PuzzlePiece color="#E53935" className="absolute opacity-10 w-24 h-24 top-10 left-10 rotate-12" />
        <PuzzlePiece color="#F9A825" className="absolute opacity-10 w-16 h-16 top-32 right-20 -rotate-6" />
        <PuzzlePiece color="#43A047" className="absolute opacity-10 w-20 h-20 bottom-40 left-16 rotate-45" />
        <PuzzlePiece color="#F9A825" className="absolute opacity-10 w-28 h-28 bottom-20 right-10 -rotate-12" />
        <PuzzlePiece color="#E53935" className="absolute opacity-10 w-14 h-14 top-1/2 left-8 rotate-30" />
      </div>

      <div className="relative z-10">
        {/* ========== HERO ========== */}
        <header className="flex flex-col items-center justify-center px-4 py-16 text-center">
          {/* Logo placeholder / Title */}
          <div className="mb-6 scroll-reveal opacity-0 translate-y-6 transition-all duration-700">
            <div className="flex items-center justify-center gap-3 mb-2">
              <PuzzlePiece color="#E53935" className="w-12 h-12" />
              <PuzzlePiece color="#F9A825" className="w-12 h-12" />
              <PuzzlePiece color="#43A047" className="w-12 h-12" />
              <PuzzlePiece color="#1E88E5" className="w-12 h-12" />
            </div>
            <h1
              className="text-white font-black text-5xl md:text-7xl tracking-tight drop-shadow-lg"
              style={{ textShadow: "0 4px 20px rgba(0,0,0,0.3)" }}
            >
              TEAcolher
            </h1>
            <div className="h-1 mt-2 mx-auto rounded-full w-40"
              style={{ background: "linear-gradient(90deg, #E53935, #F9A825, #43A047, #1E88E5)" }}
            />
          </div>

          <p className="text-white text-xl md:text-2xl font-bold mb-2 scroll-reveal opacity-0 translate-y-6 transition-all duration-700 delay-100"
            style={{ textShadow: "0 2px 8px rgba(0,0,0,0.3)" }}>
            🧩 Acolhendo famílias, fortalecendo cuidados! 🧩
          </p>
          <p className="text-blue-100 text-base md:text-lg mb-8 font-semibold scroll-reveal opacity-0 translate-y-6 transition-all duration-700 delay-150">
            UniCerrado — Centro Universitário de Goiatuba
          </p>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white text-blue-700 font-bold px-6 py-3 rounded-full shadow-lg hover:scale-105 transition-transform duration-200 scroll-reveal opacity-0 translate-y-6 transition-all duration-700 delay-200"
            style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.25)" }}
          >
            <Instagram size={22} />
            @teacolher.unc
          </a>
        </header>

        {/* ========== ABOUT ========== */}
        <section className="px-4 py-12 max-w-3xl mx-auto scroll-reveal opacity-0 translate-y-8 transition-all duration-700 delay-100">
          <div
            className="rounded-3xl p-8 shadow-2xl"
            style={{ background: "rgba(255,255,255,0.12)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.2)" }}
          >
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="text-yellow-300" size={30} />
              <h2 className="text-white font-black text-2xl md:text-3xl">Sobre o Projeto</h2>
            </div>
            <div className="h-1 mb-6 rounded-full w-20"
              style={{ background: "linear-gradient(90deg, #F9A825, #E53935)" }}
            />
            <p className="text-blue-50 text-base md:text-lg leading-relaxed mb-4 font-medium">
              O <strong className="text-yellow-300">TEAcolher</strong> é um projeto de extensão universitária que oferece um
              grupo de acolhimento para famílias de crianças com <strong className="text-yellow-300">Transtorno do Espectro Autista (TEA)</strong>.
              Nosso objetivo é criar um espaço seguro, acolhedor e informativo, onde pais, mães e cuidadores possam
              compartilhar experiências, tirar dúvidas e receber apoio emocional e orientações práticas.
            </p>
            <p className="text-blue-50 text-base md:text-lg leading-relaxed font-medium">
              Acreditamos que uma família bem orientada e apoiada é fundamental para o desenvolvimento saudável e
              feliz de toda criança. O TEAcolher nasce do desejo de unir conhecimento acadêmico e calor humano
              para fortalecer cada família nessa jornada.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {["Acolhimento", "TEA", "Família", "Autismo", "Extensão Universitária"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-sm font-bold text-white"
                  style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.3)" }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ========== TEAM ========== */}
        <section className="px-4 py-12 max-w-5xl mx-auto">
          <div className="text-center mb-10 scroll-reveal opacity-0 translate-y-6 transition-all duration-700">
            <div className="flex items-center justify-center gap-3 mb-2">
              <Users className="text-yellow-300" size={30} />
              <h2 className="text-white font-black text-3xl md:text-4xl">Nossa Equipe</h2>
            </div>
            <div className="h-1 mt-2 mx-auto rounded-full w-24"
              style={{ background: "linear-gradient(90deg, #43A047, #F9A825)" }}
            />
            <p className="text-blue-100 mt-3 font-semibold">As pessoas por trás do TEAcolher 💙</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
            {teamMembers.map((member, i) => (
              <div
                key={`${member.name}-${member.turma}`}
                className="scroll-reveal opacity-0 translate-y-6 transition-all duration-700 flex flex-col items-center text-center"
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                <div
                  className="rounded-2xl p-4 w-full flex flex-col items-center hover:scale-105 transition-transform duration-200 cursor-default"
                  style={{
                    background: "rgba(255,255,255,0.12)",
                    backdropFilter: "blur(8px)",
                    border: `3px solid ${member.color}`,
                    boxShadow: `0 4px 20px ${member.color}44`,
                  }}
                >
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="w-20 h-20 rounded-full object-cover mb-3 shadow-lg"
                      style={{ border: `3px solid rgba(255,255,255,0.4)` }}
                    />
                  ) : (
                    <div
                      className="w-20 h-20 rounded-full flex items-center justify-center text-white font-black text-xl mb-3 shadow-lg"
                      style={{
                        background: `linear-gradient(135deg, ${member.color}, ${member.color}99)`,
                        border: `3px solid rgba(255,255,255,0.4)`,
                      }}
                    >
                      {member.initials}
                    </div>
                  )}
                  <p className="text-white font-bold text-sm leading-tight">{member.name}</p>
                  <span
                    className="mt-1 px-2 py-0.5 rounded-full text-xs font-bold text-white"
                    style={{ background: member.color }}
                  >
                    {member.turma}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ========== FOOTER ========== */}
        <footer
          className="px-4 py-10 mt-8 text-center"
          style={{ background: "rgba(0,0,0,0.25)", borderTop: "1px solid rgba(255,255,255,0.1)" }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <PuzzlePiece color="#E53935" className="w-8 h-8" />
            <PuzzlePiece color="#F9A825" className="w-8 h-8" />
            <PuzzlePiece color="#43A047" className="w-8 h-8" />
            <PuzzlePiece color="#1E88E5" className="w-8 h-8" />
          </div>
          <h3 className="text-white font-black text-2xl mb-2">TEAcolher</h3>
          <p className="text-blue-200 text-sm mb-4 font-medium">🧩 Acolhendo famílias, fortalecendo cuidados!</p>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-white font-bold hover:text-yellow-300 transition-colors duration-200 mb-6"
          >
            <Instagram size={20} />
            @teacolher.unc
          </a>

          <div className="flex items-center justify-center gap-2 text-blue-300 text-xs">
            <Heart size={14} fill="currentColor" />
            <span>© 2026 Projeto TEAcolher — UniCerrado - Centro Universitário de Goiatuba</span>
            <Heart size={14} fill="currentColor" />
          </div>
        </footer>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');
        .font-nunito { font-family: 'Nunito', sans-serif; }
        .scroll-reveal { opacity: 0; transform: translateY(1.5rem); }
        .scroll-reveal.revealed { opacity: 1; transform: translateY(0); }
      `}</style>
    </div>
  );
}
