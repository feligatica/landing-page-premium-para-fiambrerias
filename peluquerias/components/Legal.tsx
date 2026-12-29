import { Cabecera } from "./Cabecera";
import { Pie } from "./Pie";
import s from "./Legal.module.css";

export function Legal({ titulo, puntos }: { titulo: string; puntos: [string, string][] }) {
  return (
    <>
      <a className="salto" href="#contenido">Saltar al contenido</a>
      <Cabecera />
      <main id="contenido" className={`marco ${s.legal}`}>
        <h1>{titulo}</h1>
        {puntos.map(([t, d]) => <section key={t}><h2>{t}</h2><p>{d}</p></section>)}
      </main>
      <Pie />
    </>
  );
}
