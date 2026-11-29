import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import ReactBitsAccent from './components/ReactBitsAccent.jsx';
import atelier from './assets/atelier.webp';
import cuidado from './assets/cuidado.webp';
import './style.css';

const TRATAMENTOS = [
  {
    id: 'limpeza',
    nome: 'Limpeza Facial Botânica',
    duracao: '60 min',
    foco: 'Renovação e viço',
    descricao:
      'Higienização profunda com extração suave, ativos calmantes e máscara hidratante sob medida para devolver luminosidade sem agredir a barreira da pele.',
    indicacao: 'Todos os tipos de pele, inclusive sensíveis'
  },
  {
    id: 'drenagem',
    nome: 'Drenagem & Escultura Manual',
    duracao: '75 min',
    foco: 'Leveza e contorno',
    descricao:
      'Manobras rítmicas e precisas que reduzem retenção de líquidos, aliviam tensões musculares e definem o contorno corporal de forma natural.',
    indicacao: 'Inchaço, pós-viagem ou rotina de bem-estar'
  },
  {
    id: 'bioestimulo',
    nome: 'Revitalização & Firmeza Facial',
    duracao: '50 min',
    foco: 'Firmeza e textura',
    descricao:
      'Protocolo combinando radiofrequência confortável e séruns de alta concentração para estimular colágeno e suavizar linhas finas.',
    indicacao: 'Peles que buscam firmeza progressiva'
  },
  {
    id: 'avaliacao',
    nome: 'Avaliação Estética Individual',
    duracao: '40 min',
    foco: 'Diagnóstico e plano',
    descricao:
      'Conversa clínica sem pressa para analisar histórico, rotina de skincare e objetivos, montando um cronograma realista de cuidados.',
    indicacao: 'Primeira visita à Áurea'
  }
];

const DEPOIMENTOS = [
  {
    texto:
      'Cheguei procurando um procedimento rápido e saí com um plano que realmente respeitou minha pele. O ambiente é silencioso, acolhedor e nada apressado.',
    autora: 'Camila Ferreira',
    detalhe: 'Paciente há 8 meses'
  },
  {
    texto:
      'A drenagem manual mudou minha disposição na semana. Não tem aquela sensação de clínica fria; cada detalhe do atendimento parece pensado com calma.',
    autora: 'Renata Vasconcelos',
    detalhe: 'Limpeza Botânica & Drenagem'
  },
  {
    texto:
      'O que mais me ganhou foi a honestidade na avaliação. Indicaram apenas o que fazia sentido para o meu momento, sem empurrar pacotes.',
    autora: 'Mariana Lacerda',
    detalhe: 'Avaliação Individual'
  }
];

const DUVIDAS = [
  {
    pergunta: 'Como funciona a primeira avaliação?',
    resposta:
      'Reservamos 40 minutos para conversar sobre sua rotina, histórico de pele e expectativas. Ao final, você recebe uma recomendação clara de cuidados, sem compromisso de fechar pacote na hora.'
  },
  {
    pergunta: 'Os procedimentos têm tempo de recuperação?',
    resposta:
      'Nossos protocolos são pensados para encaixar na rotina. Na maioria dos casos, você sai da clínica com a pele viçosa e pronta para seguir o dia normalmente.'
  },
  {
    pergunta: 'Posso simular um horário por aqui?',
    resposta:
      'Sim. Este site é uma vitrine demonstrativa: ao escolher tratamento, data e horário, você visualiza o resumo da simulação localmente, sem envio de dados.'
  }
];

function App() {
  const modalRef = useRef(null);
  const [resumo, setResumo] = useState('');
  const [tratamentoSelecionado, setTratamentoSelecionado] = useState(
    TRATAMENTOS[3].nome
  );

  function abrirAgendamento(nome) {
    setTratamentoSelecionado(nome);
    setResumo('');
    modalRef.current?.showModal();
  }

  return (
    <>
      <header className="topbar">
        <a className="marca" href="#inicio">
          Áurea
          <span>Clínica de Estética</span>
        </a>

        <nav className="nav">
          <a href="#tratamentos">Tratamentos</a>
          <a href="#clinica">A Clínica</a>
          <a href="#depoimentos">Depoimentos</a>
          <a href="#duvidas">Dúvidas</a>
        </nav>

        <button
          className="btn btn-outline"
          onClick={() => abrirAgendamento(TRATAMENTOS[3].nome)}
        >
          Agendar avaliação
        </button>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow">Estética integrativa · São Paulo</p>
            <h1>
              Sua beleza,
              <br />
              <em>no seu tempo.</em>
            </h1>
            <p className="lead">
              Protocolos faciais e corporais que unem técnica clínica, toque
              humano e respeito ao ritmo natural da sua pele.
            </p>

            <div className="hero-actions">
              <button
                className="btn btn-primary"
                onClick={() => abrirAgendamento(TRATAMENTOS[3].nome)}
              >
                Agendar minha avaliação ↗
              </button>
              <a className="btn-text" href="#tratamentos">
                Explorar tratamentos
              </a>
            </div>

            <dl className="hero-metrics">
              <div>
                <dt>+1.400</dt>
                <dd>Atendimentos realizados</dd>
              </div>
              <div>
                <dt>40 min</dt>
                <dd>Avaliação sem pressa</dd>
              </div>
              <div>
                <dt>100%</dt>
                <dd>Protocolos personalizados</dd>
              </div>
            </dl>
          </div>

          <figure className="hero-media">
            <img
              src={atelier}
              alt="Ambiente acolhedor da clínica de estética Áurea"
            />
            <figcaption className="hero-badge">
              <ReactBitsAccent theme="light">
                Atendimento personalizado
              </ReactBitsAccent>
            </figcaption>
          </figure>
        </section>

        <section className="section" id="tratamentos">
          <div className="section-head">
            <div>
              <p className="eyebrow">Menu de cuidados</p>
              <h2>Tratamentos pensados para resultados reais</h2>
            </div>
            <p className="section-sub">
              Cada sessão começa com escuta ativa e adaptação dos ativos ao
              momento da sua pele.
            </p>
          </div>

          <div className="treatments-grid">
            {TRATAMENTOS.map((item, index) => (
              <article className="treatment-card" key={item.id}>
                <div className="treatment-meta">
                  <span>0{index + 1}</span>
                  <span>{item.duracao}</span>
                </div>
                <h3>{item.nome}</h3>
                <p className="treatment-focus">{item.foco}</p>
                <p className="treatment-desc">{item.descricao}</p>
                <p className="treatment-indication">
                  <strong>Indicação:</strong> {item.indicacao}
                </p>
                <button
                  className="btn-link"
                  onClick={() => abrirAgendamento(item.nome)}
                >
                  Simular horário ↗
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="section clinic-split" id="clinica">
          <div className="clinic-media">
            <img
              src={cuidado}
              loading="lazy"
              alt="Detalhes do espaço de atendimento da Áurea"
            />
          </div>
          <div className="clinic-copy">
            <p className="eyebrow">A Clínica</p>
            <h2>Um refúgio silencioso no meio da rotina.</h2>
            <p>
              Na Áurea, acreditamos que resultado estético consistente nasce de
              constância e conforto — nunca de pressa ou exageros.
            </p>
            <p>
              Nossas salas foram desenhadas com luz suave, temperatura
              controlada e atendimento individualizado para que cada visita seja
              também um momento de pausa.
            </p>
            <blockquote className="clinic-quote">
              “Cuidar da pele não precisa ser complicado; precisa fazer sentido
              para quem você é hoje.”
            </blockquote>
          </div>
        </section>

        <section className="section" id="depoimentos">
          <div className="section-head">
            <div>
              <p className="eyebrow">Experiências</p>
              <h2>Quem já passou pela Áurea</h2>
            </div>
          </div>

          <div className="testimonials-grid">
            {DEPOIMENTOS.map((dep) => (
              <blockquote className="testimonial-card" key={dep.autora}>
                <p>“{dep.texto}”</p>
                <footer>
                  <strong>{dep.autora}</strong>
                  <span>{dep.detalhe}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="section faq-section" id="duvidas">
          <div className="faq-intro">
            <p className="eyebrow">Dúvidas frequentes</p>
            <h2>Antes da sua primeira visita</h2>
            <p>
              Transparência desde o primeiro contato. Se preferir, simule um
              horário para conhecer o fluxo de agendamento.
            </p>
          </div>

          <div className="faq-list">
            {DUVIDAS.map((item) => (
              <details className="faq-item" key={item.pergunta}>
                <summary>{item.pergunta}</summary>
                <p>{item.resposta}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <strong className="footer-brand">Áurea</strong>
            <p>Rua fictícia dos Jardins, 240 · São Paulo</p>
          </div>
          <div>
            <p>Segunda a Sexta, 09h às 19h · Sábado, 09h às 14h</p>
            <p className="footer-note">
              Projeto demonstrativo · Dados fictícios · Sem envio real de
              formulários
            </p>
          </div>
        </div>
      </footer>

      <dialog ref={modalRef} aria-labelledby="modal-titulo">
        <button
          className="modal-close"
          onClick={() => modalRef.current?.close()}
          aria-label="Fechar"
        >
          ×
        </button>
        <p className="eyebrow">Experiência demonstrativa</p>
        <h2 id="modal-titulo">
          {resumo ? 'Simulação concluída' : 'Simular agendamento'}
        </h2>

        {resumo ? (
          <div className="modal-result" role="status">
            <p>{resumo}</p>
            <p className="modal-hint">
              Nenhuma reserva real foi criada e nenhum dado foi enviado.
            </p>
            <button
              className="btn btn-primary"
              onClick={() => modalRef.current?.close()}
            >
              Fechar
            </button>
          </div>
        ) : (
          <form
            className="modal-form"
            onSubmit={(e) => {
              e.preventDefault();
              const form = new FormData(e.currentTarget);
              const data = String(form.get('data'))
                .split('-')
                .reverse()
                .join('/');
              const hora = form.get('hora');
              setResumo(
                `${tratamentoSelecionado} selecionado para ${data}, às ${hora}.`
              );
            }}
          >
            <label>
              Tratamento
              <select
                value={tratamentoSelecionado}
                onChange={(e) => setTratamentoSelecionado(e.target.value)}
              >
                {TRATAMENTOS.map((t) => (
                  <option key={t.id} value={t.nome}>
                    {t.nome} ({t.duracao})
                  </option>
                ))}
              </select>
            </label>

            <div className="form-row">
              <label>
                Data
                <input
                  name="data"
                  type="date"
                  required
                  min={new Date().toLocaleDateString('sv-SE')}
                />
              </label>

              <label>
                Horário
                <select name="hora" defaultValue="14:00">
                  <option value="09:00">09:00</option>
                  <option value="11:00">11:00</option>
                  <option value="14:00">14:00</option>
                  <option value="16:30">16:30</option>
                </select>
              </label>
            </div>

            <p className="modal-hint">
              Simulação local apenas para visualização do fluxo.
            </p>

            <button className="btn btn-primary" type="submit">
              Confirmar simulação
            </button>
          </form>
        )}
      </dialog>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
