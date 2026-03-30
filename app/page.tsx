import Image from "next/image";

export default function LandingPageULP() {
  const careers = [
    {
      title: "Desarrollo de Software",
      text: "Perfiles preparados para diseñar, desarrollar, implementar y mantener soluciones tecnológicas en entornos reales de trabajo.",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Salud, Seguridad y Medio Ambiente",
      text: "Estudiantes orientados a la prevención de riesgos, mejora de condiciones laborales y gestión ambiental en organizaciones públicas y privadas.",
      image:
        "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Comunicación, Publicidad y Audiovisual",
      text: "Talento creativo para producción de contenidos, campañas, piezas digitales, comunicación institucional y proyectos multimedia.",
      image:
        "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Turismo y Finanzas",
      text: "Perfiles capaces de aportar en gestión de servicios, atención al cliente, análisis financiero, presupuestos y toma de decisiones.",
      image:
        "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  const benefits = [
    "Acceso a talento universitario actualizado",
    "Acompañamiento institucional en todo el proceso",
    "Perfiles para proyectos concretos y necesidades reales",
    "Vinculación temprana con futuros profesionales",
  ];

  const modalities = [
    {
      title: "Pasantías Educativas",
      desc: "Instancias formativas remuneradas orientadas a la inserción laboral progresiva.",
      detail: "Duración de 2 a 12 meses, con posibilidad de renovación.",
    },
    {
      title: "Prácticas Profesionales",
      desc: "Experiencias formativas no remuneradas integradas al plan de estudios.",
      detail: "Carga horaria estimada entre 130 y 300 horas.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80"
            alt="Equipo de trabajo"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-950/65" />
          <div className="absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-orange-400/30 blur-3xl" />
          <div className="absolute -top-16 -left-16 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-20 md:px-10 lg:grid-cols-2 lg:items-center lg:py-28">
          <div>
            <div className="mb-4 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur">
              Universidad de La Punta · Vinculación con organizaciones
            </div>
            <h1 className="max-w-2xl text-4xl font-bold leading-tight text-white md:text-6xl">
              Pasantías y Prácticas Profesionales con impacto real
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
              Conectá tu organización con estudiantes universitarios preparados para sumar valor,
              innovación y compromiso a tus proyectos.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contacto"
                className="rounded-2xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition hover:scale-[1.02]"
              >
                Quiero incorporar talento ULP
              </a>
              <a
                href="#modalidades"
                className="rounded-2xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                Ver modalidades
              </a>
            </div>
          </div>

          <div className="lg:justify-self-end">
            <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-xl shadow-2xl">
              <div className="grid gap-4 sm:grid-cols-2">
                {benefits.map((item) => (
                  <div key={item} className="rounded-2xl bg-white/10 p-4 text-white">
                    <p className="text-sm font-medium leading-6">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
              Propuesta de valor
            </span>
            <h2 className="mt-3 text-3xl font-bold md:text-5xl">
              Una alianza entre formación académica y necesidades reales del mercado
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              La ULP acompaña a empresas, instituciones y organizaciones que buscan incorporar
              talento joven con formación actualizada, capacidad técnica y potencial de desarrollo.
            </p>
          </div>
          <div className="overflow-hidden rounded-[2rem] shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80"
              alt="Reunión profesional"
              className="h-[420px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section id="modalidades" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
              Modalidades
            </span>
            <h2 className="mt-3 text-3xl font-bold md:text-5xl">
              Dos formas de incorporar talento universitario
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {modalities.map((modality) => (
              <div
                key={modality.title}
                className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200"
              >
                <h3 className="text-2xl font-bold text-slate-900">{modality.title}</h3>
                <p className="mt-4 text-slate-600 leading-7">{modality.desc}</p>
                <div className="mt-6 rounded-2xl bg-slate-100 p-4 text-sm font-medium text-slate-700">
                  {modality.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
            Perfiles disponibles
          </span>
          <h2 className="mt-3 text-3xl font-bold md:text-5xl">
            Carreras con perfiles para distintos sectores y proyectos
          </h2>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {careers.map((career) => (
            <div
              key={career.title}
              className="overflow-hidden rounded-[2rem] bg-white shadow-lg ring-1 ring-slate-200"
            >
              <img src={career.image} alt={career.title} className="h-64 w-full object-cover" />
              <div className="p-7">
                <h3 className="text-2xl font-bold text-slate-900">{career.title}</h3>
                <p className="mt-4 leading-7 text-slate-600">{career.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-900 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:px-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-400">
              Cómo sumarse
            </span>
            <h2 className="mt-3 text-3xl font-bold md:text-5xl">
              Iniciá el vínculo con tu organización de forma simple
            </h2>
            <p className="mt-6 max-w-xl text-slate-300 leading-8">
              Para avanzar, la organización debe establecer un Convenio Marco de Cooperación y
              Colaboración y presentar la documentación correspondiente.
            </p>
          </div>
          <div className="rounded-[2rem] bg-white/5 p-8 ring-1 ring-white/10 backdrop-blur">
            <h3 className="text-xl font-semibold">Documentación necesaria</h3>
            <ul className="mt-5 space-y-3 text-slate-300">
              <li>• DNI del titular de la empresa</li>
              <li>• Estatuto Social</li>
              <li>• En caso de apoderado, poder y DNI correspondiente</li>
              <li>• Cantidad de perfiles o cupos requeridos</li>
              <li>• Funciones, tecnologías y objetivos formativos</li>
              <li>• Plazos, duración y modalidad de trabajo</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="contacto" className="relative overflow-hidden bg-gradient-to-br from-orange-500 to-orange-400 py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.22),transparent_30%)]" />
        <div className="relative mx-auto max-w-5xl px-6 text-center md:px-10">
          <h2 className="text-3xl font-bold text-white md:text-5xl">
            Sumá talento ULP a tu organización
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-orange-50">
            Generá nuevas oportunidades, fortalecé tus proyectos y vinculá tu organización con
            estudiantes que se están formando para transformar el presente y el futuro del trabajo.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button className="rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-orange-600 shadow-lg transition hover:scale-[1.02]">
              Iniciar convenio
            </button>
            <button className="rounded-2xl border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              Solicitar información
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
