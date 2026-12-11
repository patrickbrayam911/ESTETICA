import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  AVALIACAO,
  CONTATO,
  DEPOIMENTOS,
  DUVIDAS,
  PROFISSIONAL,
  TODOS_OS_SERVICOS,
  TRATAMENTOS
} from './data.js';
import {
  horariosDoDia,
  mesmoDia,
  proximosDias,
  proximosHorarios,
  rotuloCurto,
  rotuloLongo
} from './agenda.js';
import './style.css';

// Fotos geradas no Higgsfield entram em src/assets/luz-*.webp.
// Enquanto não existirem, a composição de luz ocupa o lugar.
const FOTOS = import.meta.glob('./assets/luz-*.{webp,jpg,jpeg,png}', {
  eager: true,
  import: 'default'
});

function foto(nome) {
  const chave = Object.keys(FOTOS).find((k) => k.includes(`/luz-${nome}.`));
  return chave ? FOTOS[chave] : null;
}

const LINKS = [
  ['#avaliacao', 'A avaliação'],
  ['#quem-cuida', 'Quem cuida'],
  ['#tratamentos', 'Tratamentos'],
  ['#clinica', 'A clínica'],
  ['#duvidas', 'Dúvidas']
];

/* Luz de cobogó: a assinatura visual. Desliza devagar com a rolagem,
   como o sol mudando de ângulo no fim da tarde. */
function useSolNaRolagem() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const atualizar = () => {
      raf = 0;
      const p = Math.min(1, window.scrollY / (document.body.scrollHeight - window.innerHeight || 1));
      document.documentElement.style.setProperty('--sol', p.toFixed(4));
    };
    const aoRolar = () => {
      if (!raf) raf = requestAnimationFrame(atualizar);
    };
    atualizar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => {
      window.removeEventListener('scroll', aoRolar);
      cancelAnimationFrame(raf);
    };
  }, []);
}

function Luz({ className = '' }) {
  return <div className={`luz ${className}`} aria-hidden="true" />;
}

function Foto({ nome, alt, largura, altura, sizes, className = '', prioridade = false }) {
  const src = foto(nome);
  const pequena = foto(`${nome}-800`);
  if (!src) {
    return (
      <div className={`foto foto-vazia ${className}`} style={{ aspectRatio: `${largura} / ${altura}` }}>
        <span>Foto em produção</span>
      </div>
    );
  }
  return (
    <img
      className={`foto ${className}`}
      src={src}
      srcSet={pequena ? `${pequena} 800w, ${src} ${largura}w` : undefined}
      sizes={pequena ? sizes : undefined}
      alt={alt}
      width={largura}
      height={altura}
      loading={prioridade ? 'eager' : 'lazy'}
      fetchpriority={prioridade ? 'high' : 'auto'}
      decoding="async"
    />
  );
}

function Horarios({ quantidade, aoEscolher, className = '' }) {
  const lista = useMemo(() => proximosHorarios(quantidade), [quantidade]);
  return (
    <ul className={`horarios ${className}`} aria-label="Próximos horários livres para a avaliação">
      {lista.map(({ data, hora }) => (
        <li key={`${data.toISOString()}${hora}`}>
          <button className="chip chip-livre" onClick={() => aoEscolher({ data, hora })}>
            <span className="chip-dia">{rotuloCurto(data)}</span>
            <span className="chip-hora">{hora}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function Agendamento({ dialogRef, pedido }) {
  const dias = useMemo(() => proximosDias(10), []);
  const [servicoId, setServicoId] = useState(AVALIACAO.id);
  const [dia, setDia] = useState(null);
  const [hora, setHora] = useState(null);
  const [confirmado, setConfirmado] = useState(false);
  const [erro, setErro] = useState('');
  const tituloResultado = useRef(null);

  useEffect(() => {
    if (!pedido) return;
    setServicoId(pedido.servicoId ?? AVALIACAO.id);
    setDia(pedido.data ?? null);
    setHora(pedido.hora ?? null);
    setConfirmado(false);
    setErro('');
  }, [pedido]);

  useEffect(() => {
    if (confirmado) tituloResultado.current?.focus();
  }, [confirmado]);

  const servico = TODOS_OS_SERVICOS.find((s) => s.id === servicoId);
  const horariosDia = dia ? horariosDoDia(dia) : [];

  function confirmar(e) {
    e.preventDefault();
    if (!dia || !hora) {
      setErro('Escolha um dia e um horário livre para continuar.');
      return;
    }
    setConfirmado(true);
  }

  return (
    <dialog ref={dialogRef} className="agenda" aria-labelledby="agenda-titulo">
      <button className="fechar" onClick={() => dialogRef.current?.close()} aria-label="Fechar agendamento">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>

      {confirmado ? (
        <div className="agenda-resultado" role="status">
          <h2 id="agenda-titulo" tabIndex={-1} ref={tituloResultado}>
            Horário reservado <span>(simulação)</span>
          </h2>
          <p className="resumo">
            <strong>{servico.nome}</strong>
            <br />
            {rotuloLongo(dia)}, às {hora}
            <br />
            com {PROFISSIONAL.nome} · {servico.duracao} min
          </p>
          <p className="nota">
            Numa clínica real, você receberia a confirmação pelo WhatsApp e um lembrete na véspera.
            Aqui nenhum dado foi enviado e nenhuma reserva foi criada.
          </p>
          <div className="agenda-acoes">
            <button className="botao" onClick={() => dialogRef.current?.close()}>
              Concluir
            </button>
            <button className="botao-texto" onClick={() => setConfirmado(false)}>
              Alterar horário
            </button>
          </div>
        </div>
      ) : (
        <form className="agenda-form" onSubmit={confirmar} noValidate>
          <h2 id="agenda-titulo">Escolha seu horário</h2>
          <p className="nota">Simulação: nada é enviado.</p>

          <label className="campo">
            <span>O que você quer agendar</span>
            <select value={servicoId} onChange={(e) => setServicoId(e.target.value)}>
              {TODOS_OS_SERVICOS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nome} · {s.duracao} min
                </option>
              ))}
            </select>
          </label>
          {servicoId !== AVALIACAO.id && (
            <p className="nota">Primeira vez na Áurea? A avaliação vem antes de qualquer tratamento.</p>
          )}

          <fieldset>
            <legend>Dia</legend>
            <div className="trilho">
              {dias.map(({ data }) => (
                <button
                  type="button"
                  key={data.toISOString()}
                  className={`chip ${mesmoDia(data, dia) ? 'chip-ativo' : ''}`}
                  aria-pressed={mesmoDia(data, dia)}
                  onClick={() => {
                    setDia(data);
                    setHora(null);
                    setErro('');
                  }}
                >
                  {rotuloCurto(data)}
                </button>
              ))}
            </div>
            <p className="nota">Domingos fechados. Aos sábados, até as 14h.</p>
          </fieldset>

          <fieldset disabled={!dia}>
            <legend>Horário</legend>
            {dia ? (
              <div className="grade-horas">
                {horariosDia.map((h) => (
                  <button
                    type="button"
                    key={h.hora}
                    className={`chip ${h.hora === hora ? 'chip-ativo' : ''} ${h.livre ? '' : 'chip-ocupado'}`}
                    disabled={!h.livre}
                    aria-pressed={h.hora === hora}
                    aria-label={h.livre ? h.hora : `${h.hora}, ocupado`}
                    onClick={() => {
                      setHora(h.hora);
                      setErro('');
                    }}
                  >
                    {h.hora}
                  </button>
                ))}
              </div>
            ) : (
              <p className="nota">Escolha um dia para ver os horários.</p>
            )}
          </fieldset>

          {erro && (
            <p className="erro" role="alert">
              {erro}
            </p>
          )}

          <button className="botao botao-largo" type="submit">
            {dia && hora ? `Reservar ${rotuloCurto(dia)}, ${hora}` : 'Reservar horário'}
          </button>
        </form>
      )}
    </dialog>
  );
}

function App() {
  const dialogRef = useRef(null);
  const [pedido, setPedido] = useState(null);
  const [menuAberto, setMenuAberto] = useState(false);
  useSolNaRolagem();

  function agendar(dados = {}) {
    setPedido({ ...dados, n: Date.now() });
    setMenuAberto(false);
    dialogRef.current?.showModal();
  }

  return (
    <>
      <a className="pular" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className="topo">
        <div className="topo-interno">
          <a className="marca" href="#inicio" aria-label="Áurea, início">
            Áurea
          </a>
          <nav className={`nav ${menuAberto ? 'nav-aberta' : ''}`} id="menu" aria-label="Seções">
            {LINKS.map(([href, texto]) => (
              <a key={href} href={href} onClick={() => setMenuAberto(false)}>
                {texto}
              </a>
            ))}
          </nav>
          <div className="topo-acoes">
            <a className="botao-linha" href="#contato">
              WhatsApp
            </a>
            <button
              className="menu-botao"
              aria-expanded={menuAberto}
              aria-controls="menu"
              onClick={() => setMenuAberto((v) => !v)}
            >
              {menuAberto ? 'Fechar' : 'Menu'}
            </button>
          </div>
        </div>
      </header>

      <main id="conteudo">
        <section className="hero" id="inicio">
          <Luz className="luz-hero" />
          <div className="hero-interno">
            <h1>
              Sua beleza, <strong>no seu tempo.</strong>
            </h1>
            <p className="lead">
              Comece por 40 minutos de conversa sem pressa. Só indicamos o que faz sentido para a sua
              pele, sem pacotes empurrados.
            </p>
            <div className="hero-agenda">
              <p className="hero-agenda-titulo">Próximos horários para a avaliação</p>
              <Horarios quantidade={4} aoEscolher={agendar} />
              <button className="botao-texto" onClick={() => agendar()}>
                Ver todos os horários
              </button>
            </div>
            <p className="hero-meta">
              <span>{AVALIACAO.duracao} min</span>
              <span>
                {AVALIACAO.preco} <span className="amostra">(valor de exemplo)</span>
              </span>
              <span>com {PROFISSIONAL.nome}</span>
            </p>
          </div>
        </section>

        <section className="secao avaliacao" id="avaliacao" aria-labelledby="avaliacao-titulo">
          <div className="secao-cabeca">
            <h2 id="avaliacao-titulo">
              O que acontece <strong>nos 40 minutos</strong>
            </h2>
            <p>
              A avaliação é o começo de tudo na Áurea. Nenhum tratamento é indicado antes dela.
            </p>
          </div>
          <ol className="linha-do-tempo">
            {AVALIACAO.etapas.map((etapa) => (
              <li key={etapa.titulo}>
                <h3>
                  {etapa.titulo} <span className="tempo">{etapa.tempo}</span>
                </h3>
                <p>{etapa.texto}</p>
              </li>
            ))}
          </ol>
          <div className="avaliacao-fim">
            <Foto
              nome="detalhe"
              alt="Mãos da profissional tocando o rosto de uma cliente de olhos fechados durante a análise da pele"
              largura={1600}
              altura={2000}
              sizes="(max-width: 960px) 100vw, 44vw"
              className="foto-detalhe"
            />
            <div className="preco">
              <p>
                <span className="preco-valor">{AVALIACAO.preco}</span>
                <span className="preco-nota">
                  {AVALIACAO.precoNota}. <span className="amostra">Valor de exemplo.</span>
                </span>
              </p>
              <button className="botao" onClick={() => agendar()}>
                Agendar avaliação
              </button>
            </div>
          </div>
        </section>

        <section className="secao quem-cuida" id="quem-cuida" aria-labelledby="quem-titulo">
          <Foto
            nome="helena"
            alt={`${PROFISSIONAL.nome} na sala de atendimento, sob a luz do fim de tarde`}
            largura={1600}
            altura={2000}
            sizes="(max-width: 960px) 100vw, 40vw"
            className="foto-retrato"
          />
          <div className="quem-texto">
            <h2 id="quem-titulo">Quem cuida de você</h2>
            <p className="quem-nome">{PROFISSIONAL.nome}</p>
            <p className="quem-cargo">
              {PROFISSIONAL.cargo} · {PROFISSIONAL.registro}
            </p>
            <p>{PROFISSIONAL.bio}</p>
            <figure className="citacao">
              <blockquote>
                <p>{PROFISSIONAL.citacao}</p>
              </blockquote>
              <figcaption>{PROFISSIONAL.nome}</figcaption>
            </figure>
          </div>
        </section>

        <section className="secao" id="tratamentos" aria-labelledby="trat-titulo">
          <div className="secao-cabeca">
            <h2 id="trat-titulo">Tratamentos</h2>
            <p>Indicados depois da avaliação, no ritmo da sua pele. Cada um com seus cuidados à vista.</p>
          </div>
          <ul className="lista-tratamentos">
            {TRATAMENTOS.map((t) => (
              <li key={t.id}>
                <details>
                  <summary>
                    <span className="trat-nome">{t.nome}</span>
                    <span className="trat-foco">{t.foco}</span>
                    <span className="trat-duracao">{t.duracao} min</span>
                    <svg className="seta" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </summary>
                  <div className="trat-corpo">
                    <p>{t.descricao}</p>
                    <dl>
                      <div>
                        <dt>Indicação</dt>
                        <dd>{t.indicacao}</dd>
                      </div>
                      <div>
                        <dt>Cuidados</dt>
                        <dd>{t.cuidados}</dd>
                      </div>
                    </dl>
                    <button className="botao-texto" onClick={() => agendar({ servicoId: t.id })}>
                      Agendar {t.nome}
                    </button>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </section>

        <section className="secao clinica" id="clinica" aria-labelledby="clinica-titulo">
          <Foto
            nome="sala"
            alt="Sala de atendimento da Áurea com luz do fim de tarde atravessando um cobogó"
            largura={2400}
            altura={1600}
            sizes="(max-width: 960px) 100vw, 56vw"
            className="foto-sala"
          />
          <div className="clinica-texto">
            <h2 id="clinica-titulo">Uma sala, uma pessoa por vez</h2>
            <p>
              Nossas salas têm luz natural filtrada, temperatura controlada e silêncio. Atendemos uma
              cliente por vez, sem fila e sem corredor cheio.
            </p>
          </div>
        </section>

        <section className="secao" aria-labelledby="dep-titulo">
          <h2 id="dep-titulo" className="titulo-solo">
            Quem já passou por aqui
          </h2>
          <div className="depoimentos">
            {DEPOIMENTOS.map((d) => (
              <figure key={d.autora} className="depoimento">
                <blockquote>
                  <p>{d.texto}</p>
                </blockquote>
                <figcaption>
                  <strong>{d.autora}</strong>
                  <span>{d.detalhe}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="nota">Depoimentos fictícios, criados para esta vitrine.</p>
        </section>

        <section className="secao duvidas" id="duvidas" aria-labelledby="duv-titulo">
          <h2 id="duv-titulo">Antes da sua primeira visita</h2>
          <div className="lista-duvidas">
            {DUVIDAS.map((d, i) => (
              <details key={d.pergunta} open={i === 0}>
                <summary>
                  {d.pergunta}
                  <svg className="seta" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </summary>
                <p>{d.resposta}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="fecho" id="contato" aria-labelledby="fecho-titulo">
          <Luz className="luz-fecho" />
          <div className="fecho-interno">
            <h2 id="fecho-titulo">
              Sua primeira conversa, <strong>sem pressa.</strong>
            </h2>
            <Horarios quantidade={6} aoEscolher={agendar} className="horarios-fecho" />
            <div className="contato">
              <div>
                <h3>Endereço</h3>
                <p>
                  {CONTATO.endereco}
                  <br />
                  {CONTATO.bairro}
                </p>
              </div>
              <div>
                <h3>Horários</h3>
                <dl>
                  {CONTATO.horarios.map(([d, h]) => (
                    <div key={d}>
                      <dt>{d}</dt>
                      <dd>{h}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <h3>WhatsApp</h3>
                <p>
                  {CONTATO.whatsapp}
                  <br />
                  <span className="nota">número fictício</span>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="rodape">
        <span className="marca">Áurea</span>
        <p>Projeto de portfólio · clínica, pessoas e dados fictícios · nenhum formulário é enviado.</p>
      </footer>

      <div className="barra-movel">
        <button className="botao" onClick={() => agendar()}>
          Agendar avaliação
        </button>
        <a className="botao-linha" href="#contato">
          WhatsApp
        </a>
      </div>

      <Agendamento dialogRef={dialogRef} pedido={pedido} />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
