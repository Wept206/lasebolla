import Countdown from "./components/Countdown";
import HolidayList from "./components/HolidayList";
import Snowfall from "./components/Snowfall";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <Snowfall />

      {/* Hero */}
      <section className="relative mx-auto flex max-w-3xl flex-col items-center px-6 pt-24 pb-16 text-center sm:pt-32">
        <p className="text-ember-400 text-sm tracking-wide">
          24 de diciembre, noche de pino y canela
        </p>
        <h1 className="mt-4 font-display text-5xl sm:text-7xl italic leading-[1.05]">
          Noche de Pino
        </h1>
        <p className="mt-6 max-w-md text-snow/70">
          Faltan pocos días para que las luces se enciendan, la mesa se
          llene y la casa huela a naranja y clavo. Aquí tienes la cuenta
          exacta.
        </p>

        <div className="mt-12">
          <Countdown />
        </div>
      </section>

      {/* Holidays, powered by API */}
      <section className="relative mx-auto max-w-2xl px-6 pb-28">
        <HolidayList />
      </section>

      <footer className="relative border-t border-snow/10 px-6 py-8 text-center text-xs text-snow/40">
        Hecho con Next.js · Desplegado en Vercel
      </footer>
    </main>
  );
}
