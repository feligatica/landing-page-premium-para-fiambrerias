"use client";

import { MessageCircle, Plus } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { panel, pesos } from "@/config/landing";
import s from "./Panel.module.css";

const estados = ["Nuevos", "Preparando", "Listos"] as const;
type Pedido = { id: number; cliente: string; hora: string; items: readonly string[]; total: number; codigo: string; estado: number };

const iniciales: Pedido[] = panel.pedidos.slice(0, 3).map((p, i) => ({ ...p, id: i, estado: i }));

/** Recreación interactiva del panel de la demo. Los datos son de ejemplo y no salen de esta página. */
export function Panel() {
  const [vista, setVista] = useState<"pedidos" | "productos">("pedidos");
  const [pedidos, setPedidos] = useState(iniciales);
  const [columna, setColumna] = useState(0);
  const [aviso, setAviso] = useState("");
  const [productos, setProductos] = useState(() => panel.productos.map((p) => ({ ...p, visible: true })));
  const siguiente = useRef(iniciales.length);
  const enfocar = useRef<number | null>(null);
  const raiz = useRef<HTMLDivElement>(null);

  // El foco acompaña al pedido cuando cambia de columna.
  useEffect(() => {
    if (enfocar.current === null) return;
    raiz.current?.querySelector<HTMLElement>(`[data-pedido="${enfocar.current}"]`)?.focus({ preventScroll: true });
    enfocar.current = null;
  }, [pedidos]);

  const pasar = (p: Pedido) => {
    enfocar.current = p.id;
    setPedidos((l) => l.map((x) => (x.id === p.id ? { ...x, estado: x.estado + 1 } : x)));
    setColumna(p.estado + 1);
    setAviso(p.estado === 0 ? `El pedido de ${p.cliente} está en preparación.` : `El pedido de ${p.cliente} está listo. Acá le avisás por WhatsApp.`);
  };

  const entregar = (e: FormEvent<HTMLFormElement>, p: Pedido) => {
    e.preventDefault();
    const campo = e.currentTarget.elements.namedItem("codigo") as HTMLInputElement;
    if (campo.value.trim() !== p.codigo) {
      setAviso(`Ese código no es el de ${p.cliente}. Probá con ${p.codigo}.`);
      campo.select();
      return;
    }
    setPedidos((l) => l.filter((x) => x.id !== p.id));
    setAviso(`Pedido de ${p.cliente} entregado.`);
  };

  const nuevo = () => {
    const id = siguiente.current++;
    const base = panel.pedidos[id % panel.pedidos.length];
    setPedidos((l) => [{ ...base, id, estado: 0 }, ...l]);
    setColumna(0);
    setAviso(`Entró un pedido de ${base.cliente}.`);
  };

  return (
    <section id="panel" className={s.seccion}>
      <div className="marco">
        <div className={s.encabezado}>
          <h2>Cada pedido te llega a tu panel.</h2>
          <p>Tu cliente compra en la web y vos lo ves acá, desde el celular o la compu. Entrás con tu email y tu contraseña.</p>
        </div>

        <div ref={raiz} className={s.panel}>
          <div className={s.lateral}>
            <strong>feligatica_</strong>
            <div className={s.menu} role="group" aria-label="Secciones del panel">
              <button type="button" aria-pressed={vista === "pedidos"} onClick={() => setVista("pedidos")}>Pedidos</button>
              <button type="button" aria-pressed={vista === "productos"} onClick={() => setVista("productos")}>Productos</button>
            </div>
            <span className={s.ejemplo}>Panel de ejemplo. Tocá y probalo.</span>
          </div>

          <div className={s.contenido}>
            <div className={s.arriba}>
              <h3>{vista === "pedidos" ? "Pedidos" : "Productos"}</h3>
              {vista === "pedidos" && <button type="button" className={s.principal} onClick={nuevo} disabled={pedidos.length >= 6}><Plus size={18} aria-hidden="true" />Simular un pedido</button>}
            </div>

            <p className={s.aviso} role="status">{vista === "pedidos" ? aviso || "Llevá un pedido hasta la entrega." : "Cambiá un precio y mirá cómo queda en la web."}</p>

            {vista === "pedidos" ? (
              <>
                <div className={s.filtros} role="group" aria-label="Estado de los pedidos">
                  {estados.map((e, n) => (
                    <button key={e} type="button" aria-pressed={columna === n} onClick={() => setColumna(n)}>{e} {pedidos.filter((p) => p.estado === n).length}</button>
                  ))}
                </div>
                <div className={s.tablero}>
                  {estados.map((e, n) => {
                    const lista = pedidos.filter((p) => p.estado === n);
                    return (
                      <div key={e} className={s.columna} data-elegida={columna === n}>
                        <h4>{e} <span>{lista.length}</span></h4>
                        {!lista.length && <p className={s.vacio}>{["No hay pedidos nuevos.", "Nada en preparación.", "Nada para retirar."][n]}</p>}
                        {lista.map((p) => (
                          <article key={p.id} className={s.pedido} tabIndex={-1} data-pedido={p.id} aria-label={`Pedido de ${p.cliente}`}>
                            <header><b>{p.cliente}</b><span>Retira {p.hora}</span></header>
                            <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
                            <p className={s.total}>{pesos(p.total)} <span>paga al retirar</span></p>
                            {n === 0 && <button type="button" className={s.principal} onClick={() => pasar(p)}>Empezar a preparar</button>}
                            {n === 1 && <button type="button" className={s.principal} onClick={() => pasar(p)}>Marcar como listo</button>}
                            {n === 2 && (
                              <>
                                <p className={s.mensaje}><MessageCircle size={18} aria-hidden="true" />“Hola, tu pedido está listo para retirar.”</p>
                                <form onSubmit={(ev) => entregar(ev, p)}>
                                  <label htmlFor={`codigo-${p.id}`}>Código que te dice el cliente</label>
                                  <div>
                                    <input id={`codigo-${p.id}`} name="codigo" inputMode="numeric" autoComplete="off" maxLength={4} placeholder={p.codigo} />
                                    <button className={s.principal}>Entregar</button>
                                  </div>
                                </form>
                              </>
                            )}
                          </article>
                        ))}
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <ul className={s.productos}>
                {productos.map((p, n) => (
                  <li key={p.nombre} data-visible={p.visible}>
                    <img src={`/landing/${p.foto}.webp`} width={56} height={56} loading="lazy" alt="" />
                    <span className={s.nombre}>{p.nombre}<small>{p.visible ? `En la web: ${pesos(p.precio)} ${p.medida}` : "Oculto en la web"}</small></span>
                    <label>
                      <span className={s.oculto}>Precio de {p.nombre}</span>
                      <input inputMode="numeric" value={p.precio || ""} onChange={(e) => {
                        const precio = Number(e.target.value.replace(/\D/g, "").slice(0, 6));
                        setProductos((l) => l.map((x, i) => (i === n ? { ...x, precio } : x)));
                      }} />
                    </label>
                    <button type="button" onClick={() => setProductos((l) => l.map((x, i) => (i === n ? { ...x, visible: !x.visible } : x)))}>{p.visible ? "Ocultar" : "Mostrar"}<span className={s.oculto}> {p.nombre}</span></button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <dl className={s.funciones}>
          {panel.funciones.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
