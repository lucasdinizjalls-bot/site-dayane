import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";

import capa from "./fotos/capa.jpg";
import cursoProf from "./fotos/curso-prof.jpg";
import cursoVip from "./fotos/curso-vip.jpg";
import depo1 from "./fotos/depo-1.jpg";
import depo2 from "./fotos/depo-2.jpg";
import depo4 from "./fotos/depo-4.jpg";
import depo5 from "./fotos/depo-5.jpg";
import maquiagem1 from "./fotos/maquiagem-1.jpg";
import maquiagem10 from "./fotos/maquiagem-10.jpg";
import maquiagem11 from "./fotos/maquiagem-11.jpg";
import maquiagem12 from "./fotos/maquiagem-12.jpg";
import maquiagem2 from "./fotos/maquiagem-2.jpg";
import maquiagem3 from "./fotos/maquiagem-3.jpg";
import maquiagem6 from "./fotos/maquiagem-6.jpg";
import maquiagem7 from "./fotos/maquiagem-7.jpg";
import maquiagem8 from "./fotos/maquiagem-8.jpg";
import maquiagem9 from "./fotos/maquiagem-9.jpg";
import noiva1 from "./fotos/noiva-1.jpg";
import noiva2 from "./fotos/noiva-2.jpg";
import noiva3 from "./fotos/noiva-3.jpg";
import noiva4 from "./fotos/noiva-4.jpg";
import noiva5 from "./fotos/noiva-5.jpg";
import noiva6 from "./fotos/noiva-6.jpg";
import penteado1 from "./fotos/penteado-1.jpg";
import penteado2 from "./fotos/penteado-2.jpg";
import penteado3 from "./fotos/penteado-3.jpg";
import penteado4 from "./fotos/penteado-4.jpg";
import penteado5 from "./fotos/penteado-5.jpg";
import penteado6 from "./fotos/penteado-6.jpg";
import sobre from "./fotos/sobre.jpg";
import workshop1 from "./fotos/workshop-1.jpg";
import workshop2 from "./fotos/workshop-2.jpg";
import { whatsappLink } from "./contato";

type Foto = { src: string; alt: string };
type Pergunta = {
  id: string;
  nome: string;
  tipo: "texto" | "data" | "hora" | "opcao";
  titulo: string;
  explica?: string;
  dica?: string;
  pular?: string;
  pulado?: string;
  opcoes?: string[];
};
type Estado = {
  galeria: string | null;
  ampliada: Foto | null;
  i: number;
  quiz: boolean;
  tipoQuiz: "noiva" | "geral";
  passo: number;
  r: Record<string, string>;
  erro: string;
};

export function Pagina() {
  const [state, definir] = useState<Estado>({
    galeria: null,
    ampliada: null,
    i: 0,
    quiz: false,
    tipoQuiz: "geral",
    passo: 0,
    r: {},
    erro: "",
  });
  const setState = (p: Partial<Estado> | ((s: Estado) => Partial<Estado>)) =>
    definir((s) => ({ ...s, ...(typeof p === "function" ? p(s) : p) }));

  // Com uma janela aberta: a página de trás não rola e a tecla Esc fecha.
  const janela = Boolean(state.galeria || state.ampliada || state.quiz);
  useEffect(() => {
    if (!janela) return;
    document.body.style.overflow = "hidden";
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape")
        definir((s) =>
          s.ampliada ? { ...s, ampliada: null } : { ...s, galeria: null, quiz: false },
        );
    };
    window.addEventListener("keydown", tecla);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", tecla);
    };
  }, [janela]);

  const galerias: Record<string, { titulo: string; fotos: Foto[] }> = {
    maquiagem: {
      titulo: "Maquiagem",
      fotos: [
        {
          src: maquiagem8,
          alt: "Maquiagem com delineado marcado, blush rosado e ondas glamorosas",
        },
        {
          src: maquiagem11,
          alt: "Maquiagem com pele luminosa, olho esfumado e blusa de renda preta",
        },
        { src: maquiagem1, alt: "Maquiagem glam com delineado gráfico" },
        { src: maquiagem3, alt: "Maquiagem clean com pele iluminada" },
        { src: maquiagem9, alt: "Maquiagem com olho escuro e batom rosa" },
        { src: maquiagem12, alt: "Maquiagem com pele glow e delineado, ao lado de flores rosa" },
        { src: maquiagem2, alt: "Maquiagem editorial com olhar marcado" },
        { src: maquiagem6, alt: "Maquiagem glow com look rosa e laranja" },
        { src: maquiagem10, alt: "Maquiagem com blush intenso, brinco grande e rabo de cavalo" },
        { src: maquiagem7, alt: "Maquiagem com cabelo cacheado e fundo metálico" },
      ],
    },
    penteado: {
      titulo: "Penteado profissional",
      fotos: [
        { src: penteado4, alt: "Rabo de cavalo alto com ondas" },
        { src: penteado3, alt: "Cabelo loiro longo com ondas marcadas" },
        { src: penteado6, alt: "Coque alto cacheado com fios soltos" },
        { src: penteado1, alt: "Semipreso com torção e ondas nas pontas" },
        { src: penteado5, alt: "Rabo de cavalo baixo com volume e ondas" },
        { src: penteado2, alt: "Semipreso com trança lateral" },
      ],
    },
    workshop: {
      titulo: "Workshop de automaquiagem",
      fotos: [
        {
          src: workshop1,
          alt: "Turma do workshop de automaquiagem com sacolas da Dayane Diniz Academy",
        },
        { src: workshop2, alt: "Dayane e aluna com o certificado do workshop" },
      ],
    },
  };
  const prof = {
    src: cursoProf,
    alt: "Dayane, de verde, e aluna com o certificado do curso profissionalizante",
  };
  const vip = { src: cursoVip, alt: "Dayane e aluna com o certificado do curso de automaquiagem" };
  const depoimentos: (Foto & { encaixe: "cover" | "contain" })[] = [
    {
      src: depo1,
      alt: "Mensagem de cliente dizendo que a maquiagem e os cachos ficaram intactos durante toda a noite",
      encaixe: "cover",
    },
    {
      src: depo2,
      alt: "Conversa em que a cliente conta que a maquiagem durou muito",
      encaixe: "cover",
    },
    {
      src: depo4,
      alt: "Conversa em que a cliente diz que a maquiagem durou até de manhã",
      encaixe: "contain",
    },
    {
      src: depo5,
      alt: "Mensagem de cliente agradecendo e dizendo que nunca se sentiu tão linda",
      encaixe: "cover",
    },
  ];
  // Questionário da noiva: para mudar, edite as perguntas desta lista.
  const perguntasNoiva: Pergunta[] = [
    { id: "nome", nome: "Nome", tipo: "texto", titulo: "Qual é o seu nome?", dica: "Seu nome" },
    {
      id: "data",
      nome: "Data",
      tipo: "data",
      titulo: "Qual é a data do casamento?",
      pular: "Ainda não tenho data",
      pulado: "Ainda não definida",
    },
    {
      id: "tipo",
      nome: "Casamento",
      tipo: "opcao",
      titulo: "Será cerimônia ou civil?",
      opcoes: ["Cerimônia", "Civil", "Os dois"],
    },
    {
      id: "local",
      nome: "Endereço",
      tipo: "texto",
      titulo: "Já tem endereço certo?",
      dica: "Endereço ou nome do espaço",
      pular: "Ainda não tenho",
      pulado: "Ainda não definido",
    },
    {
      id: "servico",
      nome: "Produção",
      tipo: "opcao",
      titulo: "O que você quer fazer comigo?",
      opcoes: ["Maquiagem e penteado", "Só maquiagem", "Só penteado"],
    },
    {
      id: "previa",
      nome: "Prévia",
      tipo: "opcao",
      titulo: "A prévia é muito importante. Faz sentido pra você?",
      explica:
        "É nela que a gente testa a maquiagem e o penteado, ajusta cada detalhe e chega no seu dia com tudo decidido.",
      opcoes: ["Sim, faz sentido", "Quero entender melhor na call", "Não quero prévia"],
    },
    {
      id: "inicio",
      nome: "Início do atendimento",
      tipo: "hora",
      titulo: "Qual horário podemos iniciar o atendimento?",
      explica: "Na casa de festa ou no local onde você vai se arrumar.",
      pular: "Ainda não sei",
      pulado: "Ainda não sei",
    },
    {
      id: "acompanhantes",
      nome: "Acompanhantes",
      tipo: "opcao",
      titulo: "Terá acompanhantes? Quantas?",
      opcoes: ["Não terei", "1", "2", "3", "4 ou mais"],
    },
    {
      id: "madrinhas",
      nome: "Madrinhas",
      tipo: "opcao",
      titulo: "Tem interesse em fechar pacote para madrinhas?",
      explica: "Se sim, quantas serão, em média?",
      opcoes: [
        "Não tenho interesse",
        "Até 3 madrinhas",
        "De 4 a 6 madrinhas",
        "De 7 a 10 madrinhas",
        "Mais de 10 madrinhas",
      ],
    },
    {
      id: "horario",
      nome: "Melhor horário para a call",
      tipo: "opcao",
      titulo: "Qual é o melhor horário para a nossa call?",
      opcoes: ["De manhã", "À tarde", "À noite"],
    },
  ];
  const { passo, r } = state;
  const ehNoiva = state.tipoQuiz === "noiva";
  // Questionário de orçamento (maquiagem e penteado): para mudar, edite as perguntas desta lista.
  const perguntasGeral: Pergunta[] = [
    {
      id: "g-servico",
      nome: "Serviço",
      tipo: "opcao",
      titulo: "Qual serviço você gostaria?",
      opcoes: ["Maquiagem e penteado", "Só maquiagem", "Só penteado"],
    },
    {
      id: "g-data",
      nome: "Data",
      tipo: "data",
      titulo: "Qual seria a data?",
      pular: "Ainda não tenho data",
      pulado: "Ainda não definida",
    },
    {
      id: "g-pronta",
      nome: "Horário para estar pronta",
      tipo: "hora",
      titulo: "Que horas você pretende estar pronta?",
      pular: "Ainda não sei",
      pulado: "Ainda não sei",
    },
    {
      id: "g-onde",
      nome: "Local",
      tipo: "opcao",
      titulo: "Você prefere no meu estúdio ou a domicílio?",
      explica: "Meu estúdio fica na Av. das Américas, 1155, Barra da Tijuca.",
      opcoes: ["No estúdio", "A domicílio"],
    },
    // Só aparece para quem escolhe a domicílio.
    ...(r["g-onde"] === "A domicílio"
      ? [
          {
            id: "g-endereco",
            nome: "Endereço",
            tipo: "texto" as const,
            titulo: "Qual é o endereço?",
            dica: "Rua, número e bairro",
          },
        ]
      : []),
  ];
  const perguntas = ehNoiva ? perguntasNoiva : perguntasGeral;
  const q = perguntas[passo];
  const resp = (q && r[q!.id]) || "";
  const d = new Date();
  const hoje =
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0");
  const mostra = (id: string) => {
    const v = (r[id] || "").trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(v) ? v.split("-").reverse().join("/") : v;
  };
  const responder = (v: string) =>
    setState((s) => ({ r: { ...s.r, [q!.id]: v }, passo: s.passo + 1, erro: "" }));
  const textoNoiva =
    "Oi, Dayane! Sou " +
    mostra("nome") +
    ", vim pelo seu site e quero agendar minha call para orçamento de noiva.\n\n" +
    perguntasNoiva
      .slice(1)
      .map((x) => x.nome + ": " + mostra(x.id))
      .join("\n");
  const textoGeral =
    "Oi, Dayane! Vim pelo seu site e quero fazer um orçamento.\n\n" +
    perguntasGeral.map((x) => x.nome + ": " + mostra(x.id)).join("\n");
  const abrir = (tipoQuiz: Estado["tipoQuiz"]) => () =>
    setState((s) => ({
      quiz: true,
      tipoQuiz,
      passo: s.tipoQuiz === tipoQuiz ? s.passo : 0,
      erro: "",
    }));
  const noivas: Record<number, Foto> = {
    1: { src: noiva1, alt: "Dayane ajustando o colar de uma noiva já vestida, ao lado da janela" },
    2: { src: noiva2, alt: "Dayane finalizando a maquiagem de uma noiva sorrindo" },
    3: { src: noiva3, alt: "Dayane maquiando uma noiva na varanda" },
    4: { src: noiva4, alt: "Dayane maquiando uma noiva com buquê de rosas brancas" },
    5: { src: noiva5, alt: "Dayane abraçada com uma noiva de buquê lilás" },
    6: { src: noiva6, alt: "Dayane maquiando uma noiva de véu no jardim" },
  };
  const n = depoimentos.length;
  const g = state.galeria ? galerias[state.galeria] : undefined;
  const v = {
    waCurso: whatsappLink(
      "Oi, Dayane! Vim pelo seu site e quero saber mais sobre o curso profissionalizante.",
    ),
    waVip: whatsappLink(
      "Oi, Dayane! Vim pelo seu site e quero saber mais sobre o curso VIP de automaquiagem.",
    ),
    waWorkshop: whatsappLink(
      "Oi, Dayane! Vim pelo seu site e quero saber mais sobre o workshop de automaquiagem.",
    ),
    quiz: state.quiz,
    perguntando: !!q,
    conferindo: !q,
    quizPasso: q ? "Pergunta " + (passo + 1) + " de " + perguntas.length : "Tudo pronto",
    pergunta: q ? q.titulo : "",
    dica: (q && q.dica) || "",
    ehTexto: !!q && q.tipo === "texto",
    ehData: !!q && q.tipo === "data",
    ehHora: !!q && q.tipo === "hora",
    explica: (q && q.explica) || "",
    pular: (q && q.pular) || "",
    ehOpcao: !!q && q.tipo === "opcao",
    temContinuar: !!q && q.tipo !== "opcao",
    temVoltar: passo > 0,
    hoje,
    resposta: q && resp === q.pulado ? "" : resp,
    opcoes: ((q && q.opcoes) || []).map((o) => ({
      texto: o,
      marcada: resp === o,
      borda: resp === o ? "#F2DFC6" : "rgba(196, 146, 95, 0.6)",
      fundo: resp === o ? "#8E0F2C" : "#4A0A1C",
      escolher: () => responder(o),
    })),
    erro: state.erro,
    digitar: (e: ChangeEvent<HTMLInputElement>) => {
      const v = e.target.value;
      setState((s) => ({ r: { ...s.r, [q!.id]: v }, erro: "" }));
    },
    avancar: (e: FormEvent) => {
      e.preventDefault();
      if (!q || q.tipo === "opcao") return;
      if (q.tipo === "data" && !/^\d{4}/.test(resp))
        return setState({ erro: "Escolha a data ou toque em “Ainda não tenho data”." });
      if (q.tipo === "data" && resp < hoje)
        return setState({ erro: "Essa data já passou. Confira, por favor." });
      if (!resp.trim() || resp === q.pulado)
        return setState({
          erro: q.pular ? "Preencha ou toque em “" + q.pular + "”." : "Preencha para continuar.",
        });
      responder(resp.trim());
    },
    pularPergunta: () => responder(q?.pulado ?? ""),
    voltarQuiz: () => setState((s) => ({ passo: Math.max(0, s.passo - 1), erro: "" })),
    abrirQuiz: abrir("noiva"),
    abrirOrcamento: abrir("geral"),
    fecharQuiz: () => setState({ quiz: false }),
    resumo: perguntas.map((x) => ({ nome: x.nome, valor: mostra(x.id) })),
    waQuiz: whatsappLink(ehNoiva ? textoNoiva : textoGeral),
    rotuloQuiz: ehNoiva ? "Agendar call para orçamento de noiva" : "Fazer orçamento",
    avisoFinal: ehNoiva
      ? "Suas respostas já vão prontas no WhatsApp. A gente combina o horário da call por lá."
      : "Suas respostas já vão prontas no WhatsApp. Eu te passo o orçamento por lá.",
    abrirNoiva1: () => setState({ ampliada: noivas[1] }),
    abrirNoiva2: () => setState({ ampliada: noivas[2] }),
    abrirNoiva3: () => setState({ ampliada: noivas[3] }),
    abrirNoiva4: () => setState({ ampliada: noivas[4] }),
    abrirNoiva5: () => setState({ ampliada: noivas[5] }),
    abrirNoiva6: () => setState({ ampliada: noivas[6] }),
    abrirProf: () => setState({ ampliada: prof }),
    abrirVip: () => setState({ ampliada: vip }),
    abrirWorkshop: () => setState({ galeria: "workshop" }),
    abrirMaquiagem: () => setState({ galeria: "maquiagem" }),
    abrirPenteado: () => setState({ galeria: "penteado" }),
    fecharGaleria: () => setState({ galeria: null }),
    aberta: !!g,
    tituloGaleria: g ? g.titulo : "",
    fotos: (g ? g.fotos : []).map((x) => ({
      ...x,
      rotulo: "Ampliar: " + x.alt,
      abrir: () => setState({ ampliada: x }),
    })),
    ampliada: state.ampliada,
    fecharFoto: () => setState({ ampliada: null }),
    depoimentos,
    desloca: "-" + state.i * 100 + "%",
    posicao: state.i + 1 + " / " + n,
    anterior: () => setState((s) => ({ i: (s.i - 1 + n) % n })),
    proximo: () => setState((s) => ({ i: (s.i + 1) % n })),
  };

  return (
    <div
      style={{
        fontFamily: "Inter, system-ui, sans-serif",
        fontSize: "16px",
        lineHeight: "1.65",
        color: "#FBEFEA",
        backgroundColor: "#3D0816",
        overflowX: "hidden",
      }}
    >
      <header
        style={{
          padding: "clamp(44px, 5vw, 72px) 24px clamp(56px, 7vw, 96px)",
          backgroundImage:
            "radial-gradient(ellipse 70% 50% at 82% 8%, rgba(194, 24, 91, 0.38), transparent 70%), radial-gradient(ellipse 60% 50% at 8% 55%, rgba(163, 13, 30, 0.42), transparent 70%)",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "clamp(40px, 5vw, 64px)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: "24px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                fontSize: "12px",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "#E9CDA9",
              }}
            >
              <span
                aria-hidden="true"
                style={{ width: "32px", height: "1px", backgroundColor: "#C4925F" }}
              ></span>
              <span>Beleza com presença</span>
              <span
                aria-hidden="true"
                style={{ width: "32px", height: "1px", backgroundColor: "#C4925F" }}
              ></span>
            </div>
            <h1
              style={{
                margin: "0",
                fontFamily: "Italiana, Didot, serif",
                fontWeight: "400",
                fontSize: "clamp(60px, 9vw, 122px)",
                lineHeight: "0.92",
              }}
            >
              Dayane
              <br />
              <span
                className="ouro"
                style={{
                  fontFamily: "'Cormorant Garamond', Garamond, serif",
                  fontStyle: "italic",
                  fontWeight: "300",
                  padding: "0 0.08em 0.12em",
                }}
              >
                Maquiagem
              </span>
            </h1>
            <p
              style={{
                margin: "0",
                fontFamily: "'Cormorant Garamond', Garamond, serif",
                fontSize: "clamp(22px, 2vw, 28px)",
                lineHeight: "1.35",
                maxWidth: "26ch",
                color: "#F3D9DA",
              }}
            >
              Maquiagem, penteado e cursos na Barra da Tijuca.
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "center",
                gap: "16px 32px",
                marginTop: "8px",
              }}
            >
              <button
                className="b cheio"
                type="button"
                onClick={v.abrirOrcamento}
                style={{
                  cursor: "pointer",
                  fontFamily: "inherit",
                  border: "0",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  gap: "12px",
                  minHeight: "56px",
                  boxSizing: "border-box",
                  padding: "14px 34px",
                  borderRadius: "999px",
                  color: "#2B0510",
                  fontSize: "13px",
                  fontWeight: "500",
                  letterSpacing: "0.18em",
                  lineHeight: "1.5",
                  textTransform: "uppercase",
                }}
              >
                Consultar horários
              </button>
              <a
                href="https://instagram.com/dayanemaquiagem"
                target="_blank"
                rel="noopener"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "48px",
                  textDecoration: "none",
                }}
              >
                @dayanemaquiagem
              </a>
            </div>
          </div>
          <div
            className="topo"
            style={{
              position: "relative",
              width: "100%",
              overflow: "hidden",
              borderRadius: "32px",
              boxShadow: "0 48px 100px -48px #000000",
            }}
          >
            <img
              src={capa}
              alt="Dayane, de cabelo solto e blusa preta de gola alta, olhando para a câmera"
              style={{
                display: "block",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center 24%",
              }}
              fetchPriority="high"
            />
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: "0",
                borderRadius: "32px",
                backgroundImage:
                  "radial-gradient(ellipse 62% 90% at 50% 42%, transparent 45%, rgba(74, 6, 22, 0.82) 100%)",
                boxShadow: "inset 0 0 0 1px rgba(233, 205, 169, 0.5)",
              }}
            ></div>
          </div>
        </div>
      </header>
      <main>
        <section style={{ padding: "clamp(64px, 7vw, 104px) 24px" }}>
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              gap: "56px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "20px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  fontSize: "12px",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "#E9CDA9",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{ width: "32px", height: "1px", backgroundColor: "#C4925F" }}
                ></span>
                <span>Serviços</span>
                <span
                  aria-hidden="true"
                  style={{ width: "32px", height: "1px", backgroundColor: "#C4925F" }}
                ></span>
              </div>
              <h2
                style={{
                  margin: "0",
                  fontFamily: "Italiana, Didot, serif",
                  fontWeight: "400",
                  fontSize: "clamp(40px, 4.6vw, 62px)",
                  lineHeight: "1.08",
                }}
              >
                {"O que eu posso "}
                <span
                  className="ouro"
                  style={{
                    fontFamily: "'Cormorant Garamond', Garamond, serif",
                    fontStyle: "italic",
                    fontWeight: "300",
                    paddingRight: "0.06em",
                  }}
                >
                  fazer por você
                </span>
              </h2>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))",
                gap: "20px",
              }}
            >
              <article
                className="cartao"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  padding: "34px 30px 36px",
                  borderRadius: "26px",
                  border: "1px solid rgba(196, 146, 95, 0.38)",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="50"
                  height="50"
                  viewBox="0 0 50 50"
                  fill="none"
                  stroke="#E0BD90"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="25" cy="25" r="24" strokeOpacity="0.55" />
                  <path d="M32 13c3 2 4 5 1 8l-3 3-5-5 3-3c1-2 3-3 4-3z" />
                  <path d="M25 19l5 5-2 2-5-5z" />
                  <path d="M23 21l-7 11c-1 2 1 3 3 2l9-8" />
                </svg>
                <h3
                  style={{
                    margin: "10px 0 0",
                    fontFamily: "'Cormorant Garamond', Garamond, serif",
                    fontWeight: "400",
                    fontSize: "31px",
                    lineHeight: "1.1",
                  }}
                >
                  Maquiagem profissional
                </h3>
                <p style={{ margin: "0", color: "#E3BDC2" }}>Eventos, festas e formaturas.</p>
              </article>
              <article
                className="cartao"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  padding: "34px 30px 36px",
                  borderRadius: "26px",
                  border: "1px solid rgba(196, 146, 95, 0.38)",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="50"
                  height="50"
                  viewBox="0 0 50 50"
                  fill="none"
                  stroke="#E0BD90"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="25" cy="25" r="24" strokeOpacity="0.55" />
                  <path d="M14 18h22v5H14z" />
                  <path d="M17 23v9M20.200 23v9M23.400 23v9M26.600 23v9M29.800 23v9M33 23v9" />
                </svg>
                <h3
                  style={{
                    margin: "10px 0 0",
                    fontFamily: "'Cormorant Garamond', Garamond, serif",
                    fontWeight: "400",
                    fontSize: "31px",
                    lineHeight: "1.1",
                  }}
                >
                  Penteado profissional
                </h3>
                <p style={{ margin: "0", color: "#E3BDC2" }}>Para completar a sua produção.</p>
              </article>
            </div>
          </div>
        </section>
        <section style={{ padding: "clamp(64px, 7vw, 104px) 24px" }}>
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              gap: "clamp(12px, 1.8vw, 24px)",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "20px",
                paddingBottom: "32px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  fontSize: "12px",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "#E9CDA9",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{ width: "32px", height: "1px", backgroundColor: "#C4925F" }}
                ></span>
                <span>Noivas</span>
                <span
                  aria-hidden="true"
                  style={{ width: "32px", height: "1px", backgroundColor: "#C4925F" }}
                ></span>
              </div>
              <h2
                style={{
                  margin: "0",
                  fontFamily: "Italiana, Didot, serif",
                  fontWeight: "400",
                  fontSize: "clamp(40px, 4.6vw, 62px)",
                  lineHeight: "1.08",
                }}
              >
                {"Para o seu "}
                <span
                  className="ouro"
                  style={{
                    fontFamily: "'Cormorant Garamond', Garamond, serif",
                    fontStyle: "italic",
                    fontWeight: "300",
                    paddingRight: "0.06em",
                    whiteSpace: "nowrap",
                  }}
                >
                  casamento
                </span>
              </h2>
            </div>
            <article
              style={{
                boxSizing: "border-box",
                padding: "clamp(20px, 2.4vw, 32px)",
                borderRadius: "32px",
                border: "1px solid rgba(233, 205, 169, 0.55)",
                backgroundColor: "#6B1029",
                backgroundImage:
                  "radial-gradient(ellipse 75% 130% at 100% 0%, #A3142F, transparent 70%)",
                display: "flex",
                flexWrap: "wrap-reverse",
                alignItems: "center",
                gap: "32px clamp(32px, 5vw, 72px)",
              }}
            >
              <div
                style={{
                  flex: "1 1 380px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "18px",
                  padding: "0 clamp(8px, 2vw, 32px) clamp(16px, 2vw, 0px)",
                }}
              >
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "Italiana, Didot, serif",
                    fontWeight: "400",
                    fontSize: "clamp(38px, 4.8vw, 66px)",
                    lineHeight: "1.02",
                  }}
                >
                  {"Vamos falar "}
                  <span
                    style={{
                      display: "block",
                      fontFamily: "'Cormorant Garamond', Garamond, serif",
                      fontStyle: "italic",
                      fontWeight: "300",
                      color: "#F8E3CB",
                    }}
                  >
                    do seu dia
                  </span>
                </h3>
                <p
                  style={{
                    margin: "0 0 14px",
                    fontFamily: "'Cormorant Garamond', Garamond, serif",
                    fontSize: "clamp(22px, 2vw, 27px)",
                    lineHeight: "1.35",
                  }}
                >
                  Eu passo o orçamento de noiva em uma call.
                </p>
                <button
                  type="button"
                  className="b cheio"
                  onClick={v.abrirQuiz}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    minHeight: "56px",
                    boxSizing: "border-box",
                    padding: "14px 32px",
                    borderRadius: "999px",
                    fontFamily: "inherit",
                    fontSize: "13px",
                    fontWeight: "500",
                    letterSpacing: "0.18em",
                    lineHeight: "1.5",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    cursor: "pointer",
                    border: "0",
                    color: "#2B0510",
                  }}
                >
                  Quero agendar minha call para orçamento
                </button>
              </div>
              <button
                type="button"
                className="capa"
                onClick={v.abrirNoiva2}
                aria-label="Ampliar: Dayane finalizando a maquiagem de uma noiva sorrindo"
                style={{
                  flex: "1 1 300px",
                  aspectRatio: "1 / 1",
                  display: "block",
                  minWidth: "0",
                  padding: "0",
                  border: "1px solid rgba(196, 146, 95, 0.45)",
                  borderRadius: "24px",
                  overflow: "hidden",
                  backgroundColor: "#4A0A1A",
                  cursor: "pointer",
                }}
              >
                <img
                  src={noiva2}
                  alt=""
                  style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "62% 60%",
                  }}
                  loading="lazy"
                />
              </button>
            </article>
            <div className="mosaico">
              <button
                type="button"
                className="capa deitada"
                onClick={v.abrirNoiva1}
                aria-label="Ampliar: Dayane ajustando o colar de uma noiva já vestida, ao lado da janela"
                style={{
                  display: "block",
                  minWidth: "0",
                  padding: "0",
                  border: "1px solid rgba(196, 146, 95, 0.45)",
                  borderRadius: "24px",
                  overflow: "hidden",
                  backgroundColor: "#4A0A1A",
                  cursor: "pointer",
                }}
              >
                <img
                  src={noiva1}
                  alt=""
                  style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                  }}
                  loading="lazy"
                />
              </button>
              <button
                type="button"
                className="capa deitada vira"
                onClick={v.abrirNoiva5}
                aria-label="Ampliar: Dayane abraçada com uma noiva de buquê lilás"
                style={{
                  display: "block",
                  minWidth: "0",
                  padding: "0",
                  border: "1px solid rgba(196, 146, 95, 0.45)",
                  borderRadius: "24px",
                  overflow: "hidden",
                  backgroundColor: "#4A0A1A",
                  cursor: "pointer",
                }}
              >
                <img
                  src={noiva5}
                  alt=""
                  style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "52% center",
                  }}
                  loading="lazy"
                />
              </button>
              <button
                type="button"
                className="capa empe"
                onClick={v.abrirNoiva3}
                aria-label="Ampliar: Dayane maquiando uma noiva na varanda"
                style={{
                  display: "block",
                  minWidth: "0",
                  padding: "0",
                  border: "1px solid rgba(196, 146, 95, 0.45)",
                  borderRadius: "24px",
                  overflow: "hidden",
                  backgroundColor: "#4A0A1A",
                  cursor: "pointer",
                }}
              >
                <img
                  src={noiva3}
                  alt=""
                  style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center 60%",
                  }}
                  loading="lazy"
                />
              </button>
              <button
                type="button"
                className="capa empe"
                onClick={v.abrirNoiva4}
                aria-label="Ampliar: Dayane maquiando uma noiva com buquê de rosas brancas"
                style={{
                  display: "block",
                  minWidth: "0",
                  padding: "0",
                  border: "1px solid rgba(196, 146, 95, 0.45)",
                  borderRadius: "24px",
                  overflow: "hidden",
                  backgroundColor: "#4A0A1A",
                  cursor: "pointer",
                }}
              >
                <img
                  src={noiva4}
                  alt=""
                  style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center 45%",
                  }}
                  loading="lazy"
                />
              </button>
              <button
                type="button"
                className="capa empe"
                onClick={v.abrirNoiva6}
                aria-label="Ampliar: Dayane maquiando uma noiva de véu no jardim"
                style={{
                  display: "block",
                  minWidth: "0",
                  padding: "0",
                  border: "1px solid rgba(196, 146, 95, 0.45)",
                  borderRadius: "24px",
                  overflow: "hidden",
                  backgroundColor: "#4A0A1A",
                  cursor: "pointer",
                }}
              >
                <img
                  src={noiva6}
                  alt=""
                  style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center 40%",
                  }}
                  loading="lazy"
                />
              </button>
            </div>
          </div>
        </section>
        <section style={{ padding: "clamp(64px, 7vw, 104px) 24px" }}>
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              gap: "clamp(20px, 2vw, 24px)",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "20px",
                paddingBottom: "32px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  fontSize: "12px",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "#E9CDA9",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{ width: "32px", height: "1px", backgroundColor: "#C4925F" }}
                ></span>
                <span>Cursos</span>
                <span
                  aria-hidden="true"
                  style={{ width: "32px", height: "1px", backgroundColor: "#C4925F" }}
                ></span>
              </div>
              <h2
                style={{
                  margin: "0",
                  fontFamily: "Italiana, Didot, serif",
                  fontWeight: "400",
                  fontSize: "clamp(40px, 4.6vw, 62px)",
                  lineHeight: "1.08",
                }}
              >
                {"Aprenda "}
                <span
                  className="ouro"
                  style={{
                    fontFamily: "'Cormorant Garamond', Garamond, serif",
                    fontStyle: "italic",
                    fontWeight: "300",
                    paddingRight: "0.06em",
                    whiteSpace: "nowrap",
                  }}
                >
                  com a Dayane
                </span>
              </h2>
            </div>
            <article
              style={{
                boxSizing: "border-box",
                padding: "clamp(20px, 2.4vw, 32px)",
                borderRadius: "32px",
                border: "1px solid rgba(233, 205, 169, 0.55)",
                backgroundColor: "#8E0F2C",
                backgroundImage:
                  "radial-gradient(ellipse 75% 130% at 0% 0%, #C2185B, transparent 70%)",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "32px clamp(32px, 5vw, 72px)",
              }}
            >
              <button
                type="button"
                className="capa"
                onClick={v.abrirProf}
                aria-label="Ampliar a foto do curso profissionalizante"
                style={{
                  flex: "1 1 300px",
                  minWidth: "0",
                  display: "block",
                  padding: "0",
                  border: "0",
                  borderRadius: "22px",
                  overflow: "hidden",
                  backgroundColor: "#4A0A1A",
                  cursor: "pointer",
                  aspectRatio: "1 / 1",
                }}
              >
                <img
                  src={cursoProf}
                  alt=""
                  style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center 42%",
                  }}
                  loading="lazy"
                />
              </button>
              <div
                style={{
                  flex: "1 1 380px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "18px",
                  padding: "0 clamp(8px, 2vw, 32px) clamp(16px, 2vw, 0px)",
                }}
              >
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "Italiana, Didot, serif",
                    fontWeight: "400",
                    fontSize: "clamp(38px, 4.8vw, 66px)",
                    lineHeight: "1.02",
                  }}
                >
                  {"Curso "}
                  <span
                    style={{
                      display: "block",
                      fontFamily: "'Cormorant Garamond', Garamond, serif",
                      fontStyle: "italic",
                      fontWeight: "300",
                      color: "#F8E3CB",
                    }}
                  >
                    profissionalizante
                  </span>
                </h3>
                <p
                  style={{
                    margin: "0 0 14px",
                    fontFamily: "'Cormorant Garamond', Garamond, serif",
                    fontSize: "clamp(22px, 2vw, 27px)",
                    lineHeight: "1.35",
                  }}
                >
                  Para quem quer trabalhar com maquiagem.
                </p>
                <a
                  className="b cheio"
                  href={v.waCurso}
                  target="_blank"
                  rel="noopener"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    minHeight: "56px",
                    boxSizing: "border-box",
                    padding: "14px 32px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    fontWeight: "500",
                    letterSpacing: "0.18em",
                    lineHeight: "1.5",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    color: "#2B0510",
                  }}
                >
                  Quero saber do curso
                </a>
              </div>
            </article>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
                gap: "clamp(20px, 2vw, 24px)",
              }}
            >
              <article
                style={{
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                  borderRadius: "28px",
                  border: "1px solid rgba(196, 146, 95, 0.45)",
                  backgroundImage: "linear-gradient(160deg, #6B1029, #4A0A1C)",
                }}
              >
                <button
                  type="button"
                  className="capa"
                  onClick={v.abrirVip}
                  aria-label="Ampliar a foto do curso VIP de automaquiagem"
                  style={{
                    display: "block",
                    width: "100%",
                    padding: "0",
                    border: "0",
                    overflow: "hidden",
                    backgroundColor: "#4A0A1A",
                    cursor: "pointer",
                    aspectRatio: "3 / 2",
                  }}
                >
                  <img
                    src={cursoVip}
                    alt=""
                    style={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center 45%",
                    }}
                    loading="lazy"
                  />
                </button>
                <div
                  style={{
                    flex: "1",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "clamp(26px, 3vw, 40px)",
                  }}
                >
                  <h3
                    style={{
                      margin: "0",
                      fontFamily: "'Cormorant Garamond', Garamond, serif",
                      fontWeight: "400",
                      fontSize: "clamp(30px, 2.9vw, 38px)",
                      lineHeight: "1.1",
                    }}
                  >
                    Curso VIP de automaquiagem
                  </h3>
                  <p style={{ margin: "0 0 14px", color: "#E3BDC2", fontSize: "17px" }}>
                    Aula individual, só para você.
                  </p>
                  <a
                    className="b vazado"
                    href={v.waVip}
                    target="_blank"
                    rel="noopener"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      minHeight: "56px",
                      boxSizing: "border-box",
                      padding: "14px 32px",
                      borderRadius: "999px",
                      fontSize: "13px",
                      fontWeight: "500",
                      letterSpacing: "0.18em",
                      lineHeight: "1.5",
                      textTransform: "uppercase",
                      textDecoration: "none",
                      marginTop: "auto",
                      border: "1px solid #C4925F",
                      color: "#FBEFEA",
                    }}
                  >
                    Quero o curso VIP
                  </a>
                </div>
              </article>
              <article
                style={{
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                  borderRadius: "28px",
                  border: "1px solid rgba(196, 146, 95, 0.45)",
                  backgroundImage: "linear-gradient(160deg, #6B1029, #4A0A1C)",
                }}
              >
                <button
                  type="button"
                  className="capa"
                  onClick={v.abrirWorkshop}
                  aria-label="Ver as fotos do workshop de automaquiagem"
                  style={{
                    display: "block",
                    width: "100%",
                    padding: "0",
                    border: "0",
                    overflow: "hidden",
                    backgroundColor: "#4A0A1A",
                    cursor: "pointer",
                    aspectRatio: "3 / 2",
                  }}
                >
                  <img
                    src={workshop1}
                    alt=""
                    style={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center",
                    }}
                    loading="lazy"
                  />
                </button>
                <div
                  style={{
                    flex: "1",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "clamp(26px, 3vw, 40px)",
                  }}
                >
                  <h3
                    style={{
                      margin: "0",
                      fontFamily: "'Cormorant Garamond', Garamond, serif",
                      fontWeight: "400",
                      fontSize: "clamp(30px, 2.9vw, 38px)",
                      lineHeight: "1.1",
                    }}
                  >
                    Workshop de automaquiagem
                  </h3>
                  <p style={{ margin: "0 0 14px", color: "#E3BDC2", fontSize: "17px" }}>
                    Aula em turma.
                  </p>
                  <a
                    className="b vazado"
                    href={v.waWorkshop}
                    target="_blank"
                    rel="noopener"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      minHeight: "56px",
                      boxSizing: "border-box",
                      padding: "14px 32px",
                      borderRadius: "999px",
                      fontSize: "13px",
                      fontWeight: "500",
                      letterSpacing: "0.18em",
                      lineHeight: "1.5",
                      textTransform: "uppercase",
                      textDecoration: "none",
                      marginTop: "auto",
                      border: "1px solid #C4925F",
                      color: "#FBEFEA",
                    }}
                  >
                    Quero saber do workshop
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section style={{ padding: "clamp(64px, 7vw, 104px) 24px" }}>
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "48px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "20px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  fontSize: "12px",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "#E9CDA9",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{ width: "32px", height: "1px", backgroundColor: "#C4925F" }}
                ></span>
                <span>Portfólio</span>
                <span
                  aria-hidden="true"
                  style={{ width: "32px", height: "1px", backgroundColor: "#C4925F" }}
                ></span>
              </div>
              <h2
                style={{
                  margin: "0",
                  fontFamily: "Italiana, Didot, serif",
                  fontWeight: "400",
                  fontSize: "clamp(40px, 4.6vw, 62px)",
                  lineHeight: "1.08",
                }}
              >
                {"Alguns "}
                <span
                  className="ouro"
                  style={{
                    fontFamily: "'Cormorant Garamond', Garamond, serif",
                    fontStyle: "italic",
                    fontWeight: "300",
                    paddingRight: "0.06em",
                  }}
                >
                  trabalhos
                </span>
              </h2>
            </div>
            <div
              style={{
                width: "100%",
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "clamp(12px, 1.8vw, 24px)",
              }}
            >
              <button
                type="button"
                className="capa"
                onClick={v.abrirMaquiagem}
                style={{
                  position: "relative",
                  display: "block",
                  padding: "0",
                  border: "1px solid rgba(196, 146, 95, 0.45)",
                  borderRadius: "24px",
                  overflow: "hidden",
                  backgroundColor: "#4A0A1A",
                  color: "#FBEFEA",
                  cursor: "pointer",
                  aspectRatio: "4 / 5",
                }}
              >
                <img
                  src={maquiagem8}
                  alt=""
                  style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center 40%",
                  }}
                  loading="lazy"
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: "0",
                    backgroundImage:
                      "linear-gradient(0deg, rgba(61, 8, 22, 0.94), rgba(61, 8, 22, 0) 52%)",
                  }}
                ></span>
                <span
                  style={{
                    position: "absolute",
                    left: "8%",
                    right: "8%",
                    bottom: "7%",
                    textAlign: "left",
                    fontFamily: "'Cormorant Garamond', Garamond, serif",
                    fontSize: "clamp(24px, 3.4vw, 46px)",
                    lineHeight: "1.05",
                  }}
                >
                  Maquiagem
                </span>
              </button>
              <button
                type="button"
                className="capa"
                onClick={v.abrirPenteado}
                style={{
                  position: "relative",
                  display: "block",
                  padding: "0",
                  border: "1px solid rgba(196, 146, 95, 0.45)",
                  borderRadius: "24px",
                  overflow: "hidden",
                  backgroundColor: "#4A0A1A",
                  color: "#FBEFEA",
                  cursor: "pointer",
                  aspectRatio: "4 / 5",
                }}
              >
                <img
                  src={penteado4}
                  alt=""
                  style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center 45%",
                  }}
                  loading="lazy"
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: "0",
                    backgroundImage:
                      "linear-gradient(0deg, rgba(61, 8, 22, 0.94), rgba(61, 8, 22, 0) 52%)",
                  }}
                ></span>
                <span
                  style={{
                    position: "absolute",
                    left: "8%",
                    right: "8%",
                    bottom: "7%",
                    textAlign: "left",
                    fontFamily: "'Cormorant Garamond', Garamond, serif",
                    fontSize: "clamp(24px, 3.4vw, 46px)",
                    lineHeight: "1.05",
                  }}
                >
                  Penteado profissional
                </span>
              </button>
            </div>
            <button
              className="b cheio"
              type="button"
              onClick={v.abrirOrcamento}
              style={{
                cursor: "pointer",
                fontFamily: "inherit",
                border: "0",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                minHeight: "56px",
                boxSizing: "border-box",
                padding: "14px 34px",
                borderRadius: "999px",
                color: "#2B0510",
                fontSize: "13px",
                fontWeight: "500",
                letterSpacing: "0.18em",
                lineHeight: "1.5",
                textTransform: "uppercase",
              }}
            >
              Quero ver disponibilidade para minha produção
            </button>
          </div>
        </section>
        <section
          style={{
            padding: "clamp(64px, 7vw, 104px) 24px",
            backgroundImage:
              "radial-gradient(ellipse 60% 70% at 88% 50%, rgba(163, 13, 30, 0.4), transparent 72%)",
          }}
        >
          <div
            style={{
              maxWidth: "1120px",
              margin: "0 auto",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "56px clamp(48px, 7vw, 96px)",
            }}
          >
            <div
              style={{
                flex: "1 1 400px",
                minWidth: "0",
                position: "relative",
                overflow: "hidden",
                borderRadius: "32px",
                boxShadow: "0 48px 100px -48px #000000",
              }}
            >
              <img
                src={sobre}
                alt="Mãos com pincel sobre uma paleta de maquiagem"
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "4 / 5",
                  objectFit: "cover",
                }}
                loading="lazy"
              />
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: "0",
                  borderRadius: "32px",
                  boxShadow: "inset 0 0 0 1px rgba(233, 205, 169, 0.5)",
                }}
              ></div>
            </div>
            <div
              style={{
                flex: "1 1 400px",
                minWidth: "0",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "24px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  fontSize: "12px",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "#E9CDA9",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{ width: "32px", height: "1px", backgroundColor: "#C4925F" }}
                ></span>
                <span>Sobre mim</span>
              </div>
              <h2
                style={{
                  margin: "0",
                  fontFamily: "Italiana, Didot, serif",
                  fontWeight: "400",
                  fontSize: "clamp(40px, 4.6vw, 62px)",
                  lineHeight: "1.08",
                }}
              >
                {"Eu cuido da "}
                <span
                  className="ouro"
                  style={{
                    fontFamily: "'Cormorant Garamond', Garamond, serif",
                    fontStyle: "italic",
                    fontWeight: "300",
                    paddingRight: "0.06em",
                    whiteSpace: "nowrap",
                  }}
                >
                  sua imagem.
                </span>
              </h2>
              <p
                style={{
                  margin: "0",
                  fontFamily: "'Cormorant Garamond', Garamond, serif",
                  fontSize: "clamp(23px, 2vw, 28px)",
                  lineHeight: "1.4",
                  maxWidth: "28ch",
                  color: "#F3D9DA",
                }}
              >
                {
                  "Eu sou a Dayane. Cuido da sua maquiagem e do seu cabelo para você se olhar e pensar: "
                }
                <em style={{ color: "#F2DFC6", whiteSpace: "nowrap" }}>“essa sou eu.”</em>
              </p>
              <button
                className="b vazado"
                type="button"
                onClick={v.abrirOrcamento}
                style={{
                  cursor: "pointer",
                  fontFamily: "inherit",
                  backgroundColor: "transparent",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  minHeight: "56px",
                  boxSizing: "border-box",
                  marginTop: "8px",
                  padding: "14px 32px",
                  borderRadius: "999px",
                  border: "1px solid #C4925F",
                  color: "#FBEFEA",
                  fontSize: "13px",
                  fontWeight: "500",
                  letterSpacing: "0.18em",
                  lineHeight: "1.5",
                  textTransform: "uppercase",
                }}
              >
                Quero falar com a Dayane
              </button>
            </div>
          </div>
        </section>
        <section style={{ padding: "clamp(64px, 7vw, 104px) 24px" }}>
          <div
            style={{
              maxWidth: "1000px",
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "44px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "20px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  fontSize: "12px",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "#E9CDA9",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{ width: "32px", height: "1px", backgroundColor: "#C4925F" }}
                ></span>
                <span>Clientes</span>
                <span
                  aria-hidden="true"
                  style={{ width: "32px", height: "1px", backgroundColor: "#C4925F" }}
                ></span>
              </div>
              <h2
                style={{
                  margin: "0",
                  fontFamily: "Italiana, Didot, serif",
                  fontWeight: "400",
                  fontSize: "clamp(40px, 4.6vw, 62px)",
                  lineHeight: "1.08",
                }}
              >
                {"O que minhas "}
                <span
                  className="ouro"
                  style={{
                    fontFamily: "'Cormorant Garamond', Garamond, serif",
                    fontStyle: "italic",
                    fontWeight: "300",
                    paddingRight: "0.06em",
                  }}
                >
                  clientes dizem
                </span>
              </h2>
            </div>
            <div
              style={{
                width: "100%",
                maxWidth: "420px",
                overflow: "hidden",
                borderRadius: "24px",
                border: "1px solid rgba(196, 146, 95, 0.45)",
                backgroundColor: "#4A0A1A",
              }}
            >
              <div
                className="trilho"
                style={{
                  display: "flex",
                  transition: "transform 0.6s ease",
                  transform: `translateX(${v.desloca})`,
                }}
              >
                {v.depoimentos.map((depo, indice) => (
                  <div
                    key={indice}
                    style={{
                      flex: "0 0 100%",
                      minWidth: "0",
                      aspectRatio: "5 / 7",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src={depo.src}
                      alt={depo.alt}
                      style={{
                        display: "block",
                        width: "100%",
                        height: "100%",
                        objectFit: depo.encaixe,
                      }}
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "22px" }}>
              <button
                type="button"
                className="b vazado"
                onClick={v.anterior}
                aria-label="Depoimento anterior"
                style={{
                  width: "48px",
                  height: "48px",
                  padding: "0",
                  borderRadius: "999px",
                  border: "1px solid #C4925F",
                  backgroundColor: "transparent",
                  color: "#F2DFC6",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 9H2M8 3L2 9l6 6" />
                </svg>
              </button>
              <span
                aria-live="polite"
                style={{
                  fontFamily: "'Cormorant Garamond', Garamond, serif",
                  fontSize: "24px",
                  minWidth: "54px",
                  textAlign: "center",
                  color: "#F3D9DA",
                }}
              >
                {v.posicao}
              </span>
              <button
                type="button"
                className="b vazado"
                onClick={v.proximo}
                aria-label="Próximo depoimento"
                style={{
                  width: "48px",
                  height: "48px",
                  padding: "0",
                  borderRadius: "999px",
                  border: "1px solid #C4925F",
                  backgroundColor: "transparent",
                  color: "#F2DFC6",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 9h14M10 3l6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>
        </section>
        <section style={{ padding: "clamp(64px, 7vw, 104px) 24px" }}>
          <div
            style={{
              maxWidth: "1120px",
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              gap: "60px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "20px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  fontSize: "12px",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "#E9CDA9",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{ width: "32px", height: "1px", backgroundColor: "#C4925F" }}
                ></span>
                <span>Processo</span>
                <span
                  aria-hidden="true"
                  style={{ width: "32px", height: "1px", backgroundColor: "#C4925F" }}
                ></span>
              </div>
              <h2
                style={{
                  margin: "0",
                  fontFamily: "Italiana, Didot, serif",
                  fontWeight: "400",
                  fontSize: "clamp(40px, 4.6vw, 62px)",
                  lineHeight: "1.08",
                }}
              >
                {"Como funciona "}
                <span
                  className="ouro"
                  style={{
                    fontFamily: "'Cormorant Garamond', Garamond, serif",
                    fontStyle: "italic",
                    fontWeight: "300",
                    paddingRight: "0.06em",
                    whiteSpace: "nowrap",
                  }}
                >
                  o atendimento
                </span>
              </h2>
            </div>
            <ol
              style={{
                listStyle: "none",
                margin: "0",
                padding: "0",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 270px), 1fr))",
                gap: "44px 48px",
              }}
            >
              <li style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <span
                  className="ouro"
                  aria-hidden="true"
                  style={{
                    alignSelf: "flex-start",
                    fontFamily: "'Cormorant Garamond', Garamond, serif",
                    fontWeight: "300",
                    fontSize: "84px",
                    lineHeight: "1",
                    fontVariantNumeric: "lining-nums",
                  }}
                >
                  01
                </span>
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', Garamond, serif",
                    fontSize: "27px",
                    lineHeight: "1.2",
                  }}
                >
                  Você responde algumas perguntas
                </span>
              </li>
              <li style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <span
                  className="ouro"
                  aria-hidden="true"
                  style={{
                    alignSelf: "flex-start",
                    fontFamily: "'Cormorant Garamond', Garamond, serif",
                    fontWeight: "300",
                    fontSize: "84px",
                    lineHeight: "1",
                    fontVariantNumeric: "lining-nums",
                  }}
                >
                  02
                </span>
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', Garamond, serif",
                    fontSize: "27px",
                    lineHeight: "1.2",
                  }}
                >
                  A gente alinha os detalhes
                </span>
              </li>
              <li style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <span
                  className="ouro"
                  aria-hidden="true"
                  style={{
                    alignSelf: "flex-start",
                    fontFamily: "'Cormorant Garamond', Garamond, serif",
                    fontWeight: "300",
                    fontSize: "84px",
                    lineHeight: "1",
                    fontVariantNumeric: "lining-nums",
                  }}
                >
                  03
                </span>
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', Garamond, serif",
                    fontSize: "27px",
                    lineHeight: "1.2",
                  }}
                >
                  Eu preparo sua produção
                </span>
              </li>
            </ol>
          </div>
        </section>
        <section style={{ padding: "clamp(40px, 5vw, 72px) 24px clamp(72px, 8vw, 112px)" }}>
          <div
            style={{
              maxWidth: "1040px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(56px, 8vw, 104px) clamp(24px, 6vw, 80px)",
              borderRadius: "32px",
              border: "1px solid rgba(196, 146, 95, 0.55)",
              backgroundColor: "#4A0A1A",
              backgroundImage:
                "radial-gradient(ellipse 80% 90% at 50% 0%, #7E1027, transparent 75%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: "40px",
            }}
          >
            <h2
              style={{
                margin: "0",
                fontFamily: "Italiana, Didot, serif",
                fontWeight: "400",
                fontSize: "clamp(42px, 5.8vw, 78px)",
                lineHeight: "1.05",
              }}
            >
              {"O seu momento "}
              <span
                className="ouro"
                style={{
                  display: "block",
                  fontFamily: "'Cormorant Garamond', Garamond, serif",
                  fontStyle: "italic",
                  fontWeight: "300",
                  padding: "0 0.06em 0.1em",
                }}
              >
                já vai acontecer.
              </span>
            </h2>
            <button
              className="b cheio"
              type="button"
              onClick={v.abrirOrcamento}
              style={{
                cursor: "pointer",
                fontFamily: "inherit",
                border: "0",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                minHeight: "58px",
                boxSizing: "border-box",
                padding: "14px 36px",
                borderRadius: "999px",
                color: "#2B0510",
                fontSize: "13px",
                fontWeight: "500",
                letterSpacing: "0.18em",
                lineHeight: "1.5",
                textTransform: "uppercase",
              }}
            >
              Quero fazer meu orçamento
            </button>
          </div>
        </section>
      </main>
      <footer
        style={{
          borderTop: "1px solid rgba(196, 146, 95, 0.35)",
          backgroundColor: "#2B0510",
          padding: "44px 24px 28px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "32px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "24px 40px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span
                style={{
                  fontFamily: "Italiana, Didot, serif",
                  fontSize: "32px",
                  lineHeight: "1.1",
                }}
              >
                {"Dayane "}
                <span
                  className="ouro"
                  style={{
                    fontFamily: "'Cormorant Garamond', Garamond, serif",
                    fontStyle: "italic",
                    paddingRight: "0.06em",
                  }}
                >
                  Maquiagem
                </span>
              </span>
              <span style={{ fontSize: "15px", color: "#E3BDC2" }}>
                Maquiagem, penteado e cursos
              </span>
            </div>
            <div
              style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 28px" }}
            >
              <button
                className="b cheio"
                type="button"
                onClick={v.abrirOrcamento}
                style={{
                  cursor: "pointer",
                  fontFamily: "inherit",
                  border: "0",
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "48px",
                  boxSizing: "border-box",
                  padding: "10px 28px",
                  borderRadius: "999px",
                  color: "#2B0510",
                  fontSize: "15px",
                  fontWeight: "500",
                }}
              >
                Fazer orçamento
              </button>
              <a
                href="https://instagram.com/dayanemaquiagem"
                target="_blank"
                rel="noopener"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "48px",
                  textDecoration: "none",
                }}
              >
                @dayanemaquiagem
              </a>
            </div>
          </div>
          <p
            style={{
              margin: "0",
              paddingTop: "22px",
              borderTop: "1px solid rgba(196, 146, 95, 0.22)",
              fontSize: "13px",
              textAlign: "center",
              color: "#D9AEB4",
            }}
          >
            © 2026 Dayane Maquiagem. Todos os direitos reservados.
          </p>
        </div>
      </footer>
      {v.aberta ? (
        <>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={v.tituloGaleria}
            style={{
              position: "fixed",
              inset: "0",
              zIndex: "10",
              overflowY: "auto",
              backgroundColor: "#3D0816",
            }}
          >
            <div
              style={{
                maxWidth: "1200px",
                margin: "0 auto",
                padding: "clamp(32px, 5vw, 64px) 24px",
                display: "flex",
                flexDirection: "column",
                gap: "36px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "20px",
                }}
              >
                <h2
                  style={{
                    margin: "0",
                    fontFamily: "'Cormorant Garamond', Garamond, serif",
                    fontWeight: "300",
                    fontSize: "clamp(34px, 4.6vw, 60px)",
                    lineHeight: "1.05",
                  }}
                >
                  {v.tituloGaleria}
                </h2>
                <button
                  type="button"
                  className="b vazado"
                  onClick={v.fecharGaleria}
                  style={{
                    flex: "none",
                    minHeight: "48px",
                    padding: "10px 24px",
                    borderRadius: "999px",
                    border: "1px solid #C4925F",
                    backgroundColor: "transparent",
                    color: "#FBEFEA",
                    fontFamily: "inherit",
                    fontSize: "15px",
                    cursor: "pointer",
                  }}
                >
                  Fechar
                </button>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(max(31%, 150px), 1fr))",
                  gap: "clamp(10px, 1.6vw, 20px)",
                }}
              >
                {v.fotos.map((foto, indice) => (
                  <button
                    key={indice}
                    type="button"
                    className="capa"
                    onClick={foto.abrir}
                    aria-label={foto.rotulo}
                    style={{
                      display: "block",
                      padding: "0",
                      border: "1px solid rgba(196, 146, 95, 0.35)",
                      borderRadius: "20px",
                      overflow: "hidden",
                      backgroundColor: "#4A0A1A",
                      cursor: "pointer",
                      aspectRatio: "4 / 5",
                    }}
                  >
                    <img
                      src={foto.src}
                      alt={foto.alt}
                      style={{
                        display: "block",
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "center 35%",
                      }}
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </>
      ) : null}
      {v.quiz ? (
        <>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={v.rotuloQuiz}
            style={{
              position: "fixed",
              inset: "0",
              zIndex: "15",
              overflowY: "auto",
              backgroundColor: "#3D0816",
              backgroundImage:
                "radial-gradient(ellipse 70% 50% at 90% 0%, rgba(194, 24, 91, 0.34), transparent 70%)",
            }}
          >
            <div
              style={{
                maxWidth: "680px",
                minHeight: "100%",
                boxSizing: "border-box",
                margin: "0 auto",
                padding: "clamp(24px, 4vw, 48px) 24px",
                display: "flex",
                flexDirection: "column",
                gap: "clamp(36px, 7vh, 72px)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "20px",
                }}
              >
                <span
                  aria-live="polite"
                  style={{
                    fontSize: "12px",
                    letterSpacing: "0.26em",
                    textTransform: "uppercase",
                    color: "#E9CDA9",
                  }}
                >
                  {v.quizPasso}
                </span>
                <button
                  type="button"
                  className="b vazado"
                  onClick={v.fecharQuiz}
                  style={{
                    flex: "none",
                    minHeight: "48px",
                    padding: "10px 24px",
                    borderRadius: "999px",
                    border: "1px solid #C4925F",
                    backgroundColor: "transparent",
                    color: "#FBEFEA",
                    fontFamily: "inherit",
                    fontSize: "15px",
                    cursor: "pointer",
                  }}
                >
                  Fechar
                </button>
              </div>
              {v.perguntando ? (
                <>
                  <form
                    onSubmit={v.avancar}
                    noValidate
                    style={{ margin: "0", display: "flex", flexDirection: "column", gap: "32px" }}
                  >
                    <h2
                      id="pergunta"
                      style={{
                        margin: "0",
                        fontFamily: "'Cormorant Garamond', Garamond, serif",
                        fontWeight: "300",
                        fontSize: "clamp(36px, 5.4vw, 54px)",
                        lineHeight: "1.08",
                      }}
                    >
                      {v.pergunta}
                    </h2>
                    {v.explica ? (
                      <>
                        <p style={{ margin: "-14px 0 0", color: "#F3D9DA", fontSize: "17px" }}>
                          {v.explica}
                        </p>
                      </>
                    ) : null}
                    {v.ehTexto ? (
                      <>
                        <input
                          className="campo"
                          type="text"
                          aria-labelledby="pergunta"
                          autoComplete="off"
                          maxLength={120}
                          value={v.resposta}
                          onChange={v.digitar}
                          placeholder={v.dica}
                          style={{
                            width: "100%",
                            boxSizing: "border-box",
                            minHeight: "64px",
                            padding: "14px 24px",
                            borderRadius: "18px",
                            border: "1px solid #C4925F",
                            backgroundColor: "#4A0A1C",
                            color: "#FBEFEA",
                            fontFamily: "'Cormorant Garamond', Garamond, serif",
                            fontSize: "24px",
                            lineHeight: "1.3",
                          }}
                        />
                      </>
                    ) : null}
                    {v.ehData ? (
                      <>
                        <input
                          className="campo"
                          type="date"
                          aria-labelledby="pergunta"
                          min={v.hoje}
                          value={v.resposta}
                          onChange={v.digitar}
                          style={{
                            width: "100%",
                            boxSizing: "border-box",
                            minHeight: "64px",
                            padding: "14px 24px",
                            borderRadius: "18px",
                            border: "1px solid #C4925F",
                            backgroundColor: "#4A0A1C",
                            color: "#FBEFEA",
                            fontFamily: "'Cormorant Garamond', Garamond, serif",
                            fontSize: "24px",
                            lineHeight: "1.3",
                          }}
                        />
                      </>
                    ) : null}
                    {v.ehHora ? (
                      <>
                        <input
                          className="campo"
                          type="time"
                          aria-labelledby="pergunta"
                          value={v.resposta}
                          onChange={v.digitar}
                          style={{
                            width: "100%",
                            boxSizing: "border-box",
                            minHeight: "64px",
                            padding: "14px 24px",
                            borderRadius: "18px",
                            border: "1px solid #C4925F",
                            backgroundColor: "#4A0A1C",
                            color: "#FBEFEA",
                            fontFamily: "'Cormorant Garamond', Garamond, serif",
                            fontSize: "24px",
                            lineHeight: "1.3",
                          }}
                        />
                      </>
                    ) : null}
                    {v.ehOpcao ? (
                      <>
                        <div
                          role="group"
                          aria-labelledby="pergunta"
                          style={{ display: "flex", flexDirection: "column", gap: "12px" }}
                        >
                          {v.opcoes.map((op, indice) => (
                            <button
                              key={indice}
                              type="button"
                              className="opcao"
                              onClick={op.escolher}
                              aria-pressed={op.marcada}
                              style={{
                                width: "100%",
                                minHeight: "64px",
                                padding: "14px 24px",
                                borderRadius: "18px",
                                border: `1px solid ${op.borda}`,
                                backgroundColor: op.fundo,
                                color: "#FBEFEA",
                                fontFamily: "'Cormorant Garamond', Garamond, serif",
                                fontSize: "24px",
                                lineHeight: "1.25",
                                textAlign: "left",
                                cursor: "pointer",
                              }}
                            >
                              {op.texto}
                            </button>
                          ))}
                        </div>
                      </>
                    ) : null}
                    {v.erro ? (
                      <>
                        <p role="alert" style={{ margin: "-12px 0 0", color: "#F8E3CB" }}>
                          {v.erro}
                        </p>
                      </>
                    ) : null}
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        gap: "14px",
                      }}
                    >
                      {v.temContinuar ? (
                        <>
                          <button
                            type="submit"
                            className="b cheio"
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              textAlign: "center",
                              minHeight: "56px",
                              boxSizing: "border-box",
                              padding: "14px 32px",
                              borderRadius: "999px",
                              fontFamily: "inherit",
                              fontSize: "13px",
                              fontWeight: "500",
                              letterSpacing: "0.18em",
                              lineHeight: "1.5",
                              textTransform: "uppercase",
                              textDecoration: "none",
                              cursor: "pointer",
                              border: "0",
                              color: "#2B0510",
                            }}
                          >
                            Continuar
                          </button>
                        </>
                      ) : null}
                      {v.pular ? (
                        <>
                          <button
                            type="button"
                            className="b vazado"
                            onClick={v.pularPergunta}
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              textAlign: "center",
                              minHeight: "56px",
                              boxSizing: "border-box",
                              padding: "14px 32px",
                              borderRadius: "999px",
                              fontFamily: "inherit",
                              fontSize: "13px",
                              fontWeight: "500",
                              letterSpacing: "0.18em",
                              lineHeight: "1.5",
                              textTransform: "uppercase",
                              textDecoration: "none",
                              cursor: "pointer",
                              border: "1px solid #C4925F",
                              backgroundColor: "transparent",
                              color: "#FBEFEA",
                            }}
                          >
                            {v.pular}
                          </button>
                        </>
                      ) : null}
                      {v.temVoltar ? (
                        <>
                          <button
                            type="button"
                            onClick={v.voltarQuiz}
                            style={{
                              minHeight: "48px",
                              padding: "10px 16px",
                              border: "0",
                              backgroundColor: "transparent",
                              color: "#E9CDA9",
                              fontFamily: "inherit",
                              fontSize: "15px",
                              cursor: "pointer",
                            }}
                          >
                            Voltar
                          </button>
                        </>
                      ) : null}
                    </div>
                  </form>
                </>
              ) : null}
              {v.conferindo ? (
                <>
                  <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
                    <h2
                      style={{
                        margin: "0",
                        fontFamily: "'Cormorant Garamond', Garamond, serif",
                        fontWeight: "300",
                        fontSize: "clamp(36px, 5.4vw, 54px)",
                        lineHeight: "1.08",
                      }}
                    >
                      {"Agora é só "}
                      <span
                        className="ouro"
                        style={{ fontStyle: "italic", paddingRight: "0.06em" }}
                      >
                        me enviar
                      </span>
                    </h2>
                    <dl style={{ margin: "0", borderTop: "1px solid rgba(196, 146, 95, 0.4)" }}>
                      {v.resumo.map((r, indice) => (
                        <div
                          key={indice}
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            justifyContent: "space-between",
                            gap: "2px 24px",
                            padding: "14px 0",
                            borderBottom: "1px solid rgba(196, 146, 95, 0.4)",
                          }}
                        >
                          <dt style={{ color: "#E3BDC2" }}>{r.nome}</dt>
                          <dd
                            style={{
                              margin: "0",
                              minWidth: "0",
                              overflowWrap: "anywhere",
                              fontFamily: "'Cormorant Garamond', Garamond, serif",
                              fontSize: "22px",
                              lineHeight: "1.3",
                            }}
                          >
                            {r.valor}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <p style={{ margin: "0", color: "#F3D9DA" }}>{v.avisoFinal}</p>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        gap: "14px",
                      }}
                    >
                      <a
                        className="b cheio"
                        href={v.waQuiz}
                        target="_blank"
                        rel="noopener"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          textAlign: "center",
                          minHeight: "56px",
                          boxSizing: "border-box",
                          padding: "14px 32px",
                          borderRadius: "999px",
                          fontFamily: "inherit",
                          fontSize: "13px",
                          fontWeight: "500",
                          letterSpacing: "0.18em",
                          lineHeight: "1.5",
                          textTransform: "uppercase",
                          textDecoration: "none",
                          cursor: "pointer",
                          color: "#2B0510",
                        }}
                      >
                        Enviar no WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={v.voltarQuiz}
                        style={{
                          minHeight: "48px",
                          padding: "10px 16px",
                          border: "0",
                          backgroundColor: "transparent",
                          color: "#E9CDA9",
                          fontFamily: "inherit",
                          fontSize: "15px",
                          cursor: "pointer",
                        }}
                      >
                        Voltar
                      </button>
                    </div>
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </>
      ) : null}
      {v.ampliada ? (
        <>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Foto ampliada"
            style={{
              position: "fixed",
              inset: "0",
              zIndex: "20",
              boxSizing: "border-box",
              padding: "24px",
              backgroundColor: "#2B0510",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "20px",
            }}
          >
            <img
              src={v.ampliada.src}
              alt={v.ampliada.alt}
              style={{
                maxWidth: "100%",
                maxHeight: "calc(100vh - 130px)",
                minHeight: "0",
                objectFit: "contain",
                borderRadius: "20px",
              }}
            />
            <button
              type="button"
              className="b vazado"
              onClick={v.fecharFoto}
              style={{
                flex: "none",
                minHeight: "48px",
                padding: "10px 28px",
                borderRadius: "999px",
                border: "1px solid #C4925F",
                backgroundColor: "transparent",
                color: "#FBEFEA",
                fontFamily: "inherit",
                fontSize: "15px",
                cursor: "pointer",
              }}
            >
              Voltar
            </button>
          </div>
        </>
      ) : null}
    </div>
  );
}
