import { Fragment, useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { whatsappLink } from "../../src/contato";
import abertura from "./fotos/abertura.jpg";
import noiva1 from "./fotos/noiva-1.jpg";
import noiva2 from "./fotos/noiva-2.jpg";
import noiva3 from "./fotos/noiva-3.jpg";
import noiva4 from "./fotos/noiva-4.jpg";
import noiva5 from "./fotos/noiva-5.jpg";
import noiva6 from "./fotos/noiva-6.jpg";
import dayane from "./fotos/dayane.jpg";

type Foto = { src: string; alt: string };
type Pergunta = { id: string; nome: string; tipo: "texto" | "data" | "hora" | "opcao"; titulo: string; dica?: string; explica?: string; pular?: string; pulado?: string; opcoes?: string[] };
type Estado = { ampliada: Foto | null; quiz: boolean; passo: number; r: Record<string, string>; erro: string };

const fotos: Record<number, Foto> = {
      2: { src: noiva2, alt: 'Dayane finalizando a maquiagem de uma noiva sorrindo' },
      3: { src: noiva3, alt: 'Dayane maquiando uma noiva na varanda' },
      4: { src: noiva4, alt: 'Dayane maquiando uma noiva com buquê de rosas brancas' },
      5: { src: noiva5, alt: 'Dayane abraçada com uma noiva de buquê lilás em um jardim' },
      6: { src: noiva6, alt: 'Dayane maquiando uma noiva de véu no jardim' }
    };
    
// Questionário da noiva: para mudar, edite as perguntas desta lista.
    const perguntas: Pergunta[] = [
      { id: 'nome', nome: 'Nome', tipo: 'texto', titulo: 'Qual é o seu nome?', dica: 'Seu nome' },
      { id: 'data', nome: 'Data', tipo: 'data', titulo: 'Qual é a data do casamento?', pular: 'Ainda não tenho data', pulado: 'Ainda não definida' },
      { id: 'tipo', nome: 'Casamento', tipo: 'opcao', titulo: 'Será cerimônia ou civil?', opcoes: ['Cerimônia', 'Civil', 'Os dois'] },
      { id: 'local', nome: 'Endereço', tipo: 'texto', titulo: 'Já tem endereço certo?', dica: 'Endereço ou nome do espaço', pular: 'Ainda não tenho', pulado: 'Ainda não definido' },
      { id: 'servico', nome: 'Produção', tipo: 'opcao', titulo: 'O que você quer fazer comigo?', opcoes: ['Maquiagem e penteado', 'Só maquiagem', 'Só penteado'] },
      { id: 'previa', nome: 'Prévia', tipo: 'opcao', titulo: 'A prévia é muito importante. Faz sentido pra você?', explica: 'É nela que a gente testa a maquiagem e o penteado, ajusta cada detalhe e chega no seu dia com tudo decidido.', opcoes: ['Sim, faz sentido', 'Quero entender melhor na call', 'Não quero prévia'] },
      { id: 'inicio', nome: 'Início do atendimento', tipo: 'hora', titulo: 'Qual horário podemos iniciar o atendimento?', explica: 'Na casa de festa ou no local onde você vai se arrumar.', pular: 'Ainda não sei', pulado: 'Ainda não sei' },
      { id: 'acompanhantes', nome: 'Acompanhantes', tipo: 'opcao', titulo: 'Terá acompanhantes? Quantas?', opcoes: ['Não terei', '1', '2', '3', '4 ou mais'] },
      { id: 'madrinhas', nome: 'Madrinhas', tipo: 'opcao', titulo: 'Tem interesse em fechar pacote para madrinhas?', explica: 'Se sim, quantas serão, em média?', opcoes: ['Não tenho interesse', 'Até 3 madrinhas', 'De 4 a 6 madrinhas', 'De 7 a 10 madrinhas', 'Mais de 10 madrinhas'] },
      { id: 'horario', nome: 'Melhor horário para a call', tipo: 'opcao', titulo: 'Qual é o melhor horário para a nossa call?', opcoes: ['De manhã', 'À tarde', 'À noite'] }
    ];
    
export function Noivas() {
  const [state, definir] = useState<Estado>({ ampliada: null, quiz: false, passo: 0, r: {}, erro: "" });
  const setState = (m: Partial<Estado> | ((s: Estado) => Partial<Estado>)) =>
    definir((s) => ({ ...s, ...(typeof m === "function" ? m(s) : m) }));
  const zap = whatsappLink;

  // Janela aberta: trava a rolagem do fundo e fecha com Esc.
  const janela = Boolean(state.ampliada || state.quiz);
  useEffect(() => {
    if (!janela) return;
    document.documentElement.style.overflow = "hidden";
    const tecla = (e: KeyboardEvent) => { if (e.key === "Escape") definir((s) => ({ ...s, ampliada: null, quiz: false })); };
    window.addEventListener("keydown", tecla);
    return () => { document.documentElement.style.overflow = ""; window.removeEventListener("keydown", tecla); };
  }, [janela]);

  const { passo, r } = state;
    const q = perguntas[passo];
    const resp = (q && r[q!.id]) || '';
    const d = new Date();
    const hoje = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const mostra = (id: string) => {
      const v = (r[id] || '').trim();
      return /^\d{4}-\d{2}-\d{2}$/.test(v) ? v.split('-').reverse().join('/') : v;
    };
    const responder = (v: string) => setState((s) => ({ r: { ...s.r, [q!.id]: v }, passo: s.passo + 1, erro: '' }));
    const texto = 'Oi, Dayane! Sou ' + mostra('nome') + ', vim pelo seu site de noivas e quero agendar minha call para orçamento.\n\n'
      + perguntas.slice(1).map((x) => x.nome + ': ' + mostra(x.id)).join('\n');
    const abre = (n: number) => () => setState({ ampliada: fotos[n] });
    
  const v = {
      abrirFoto2: abre(2), abrirFoto3: abre(3), abrirFoto4: abre(4), abrirFoto5: abre(5), abrirFoto6: abre(6),
      ampliada: state.ampliada,
      fecharFoto: () => setState({ ampliada: null }),
      quiz: state.quiz,
      abrirQuiz: () => setState({ quiz: true, erro: '' }),
      fecharQuiz: () => setState({ quiz: false }),
      perguntando: !!q,
      conferindo: !q,
      quizPasso: q ? 'Pergunta ' + (passo + 1) + ' de ' + perguntas.length : 'Tudo pronto',
      pergunta: q ? q.titulo : '',
      explica: (q && q.explica) || '',
      dica: (q && q.dica) || '',
      pular: (q && q.pular) || '',
      ehTexto: !!q && q.tipo === 'texto',
      ehData: !!q && q.tipo === 'data',
      ehHora: !!q && q.tipo === 'hora',
      ehOpcao: !!q && q.tipo === 'opcao',
      temContinuar: !!q && q.tipo !== 'opcao',
      temVoltar: passo > 0,
      hoje,
      resposta: q && resp === q.pulado ? '' : resp,
      opcoes: ((q && q.opcoes) || []).map((o) => ({ texto: o, marcada: resp === o, borda: resp === o ? '#8F6536' : '#E6CDB9', fundo: resp === o ? '#FAECE7' : '#FFFFFF', escolher: () => responder(o) })),
      erro: state.erro,
      digitar: (e: ChangeEvent<HTMLInputElement>) => { const v = e.target.value; setState((s) => ({ r: { ...s.r, [q!.id]: v }, erro: '' })); },
      avancar: (e: FormEvent) => {
        e.preventDefault();
        if (!q || q.tipo === 'opcao') return;
        if (q.tipo === 'data' && !/^\d{4}/.test(resp)) return setState({ erro: 'Escolha a data ou toque em “Ainda não tenho data”.' });
        if (q.tipo === 'data' && resp < hoje) return setState({ erro: 'Essa data já passou. Confira, por favor.' });
        if (!resp.trim() || resp === q.pulado) return setState({ erro: q.pular ? 'Preencha ou toque em “' + q.pular + '”.' : 'Preencha para continuar.' });
        responder(resp.trim());
      },
      pularPergunta: () => responder(q!.pulado || ""),
      voltarQuiz: () => setState((s) => ({ passo: Math.max(0, s.passo - 1), erro: '' })),
      resumo: perguntas.map((x) => ({ nome: x.nome, valor: mostra(x.id) })),
      waNoiva: zap(texto)
    };
  return (
    <div className={"pg"}>
<header className={"abertura"}>
<img loading="lazy" className={"so-pc"} src={abertura} alt={"Dayane ajustando o colar de uma noiva de vestido branco, ao lado de uma janela clara"} />
<img loading="lazy" className={"so-cel"} src={noiva3} alt={"Dayane maquiando uma noiva na varanda"} />
<div className={"rosar"} aria-hidden={"true"}></div><div className={"funde"} aria-hidden={"true"}></div>
<div className={"sobre"}>
<a className={"marca"} href={"https://dayanemaquiagem.com.br"}>Dayane Maquiagem</a>
<div className={"tit"}>
<h1>Maquiagem<br />e penteado <span className={"ouro it"}>para noivas</span></h1>
<p className={"lead"}>Da prévia ao dia do casamento,<br />eu cuido de você.</p>
<button type={"button"} className={"b cheio bt"} onClick={v.abrirQuiz}>Quero agendar minha call para orçamento</button>
</div>
</div>
</header>
<main className={"pilha"}>
<section className={"faixa bloco"}>
<div className={"cab"}><p className={"rot"}><span></span>O pacote<span></span></p><h2>O que vem <span className={"ouro it"}>no seu pacote</span></h2></div>
<div className={"pain pacote"}>
<ul className={"lista"}>
<li><h3>Prévia de maquiagem e penteado</h3><p>No meu estúdio, na Barra da Tijuca</p></li>
<li><h3>Maquiagem e penteado no dia</h3><p>Onde você for se arrumar</p></li>
<li><h3>Véu e acessórios</h3><p>Eu coloco tudo no lugar</p></li>
<li><h3>Retoque e acompanhamento</h3><p>Depois da cerimônia</p></li>
<li><h3>Até 2 acompanhantes</h3><p>Também atendidas por mim</p></li>
</ul>
<div className={"foto"}><img loading="lazy" className={"so-pc"} src={noiva2} alt={"Dayane finalizando a maquiagem de uma noiva sorrindo"} style={{ objectPosition: "80% 70%" }} /><img loading="lazy" className={"so-cel"} src={noiva1} alt={"Dayane ajustando o colar de uma noiva de vestido branco"} style={{ objectPosition: "38% 35%" }} /></div>
</div>
</section>
<section className={"faixa dupla"}>
<button type={"button"} className={"foto so-pc"} onClick={v.abrirFoto3} aria-label={"Ampliar: Dayane maquiando uma noiva na varanda"}><img loading="lazy" src={noiva3} alt={""} style={{ objectPosition: "50% 60%" }} /></button>
<button type={"button"} className={"foto so-cel"} onClick={v.abrirFoto2} aria-label={"Ampliar: Dayane finalizando a maquiagem de uma noiva sorrindo"}><img loading="lazy" src={noiva2} alt={""} style={{ objectPosition: "70% 75%" }} /></button>
<div className={"lado"}>
<p className={"rot"}><span></span>A prévia</p>
<h2>Tudo decidido <span className={"ql"}><span className={"ouro it"}>antes do grande dia</span></span></h2>
<p className={"lead"} style={{ maxWidth: "30ch" }}>É na prévia que a gente testa a maquiagem e o penteado e ajusta cada detalhe.</p>
</div>
</section>
<section className={"faixa bloco"}>
<div className={"cab"}><p className={"rot"}><span></span>Onde você estiver<span></span></p><h2>Eu vou até você, <span className={"ouro it qc"}>no Rio ou fora dele</span></h2></div>
<div className={"mosaico"}>
<button type={"button"} className={"foto"} onClick={v.abrirFoto5} aria-label={"Ampliar: Dayane abraçada com uma noiva de buquê lilás"}><img loading="lazy" src={noiva5} alt={""} style={{ objectPosition: "50% 25%" }} /></button>
<button type={"button"} className={"foto"} onClick={v.abrirFoto4} aria-label={"Ampliar: Dayane maquiando uma noiva com buquê de rosas brancas"}><img loading="lazy" src={noiva4} alt={""} style={{ objectPosition: "50% 50%" }} /></button>
</div>
</section>
<section className={"faixa bloco"} style={{ alignItems: "center", textAlign: "center" }}>
<div className={"cab"}><p className={"rot"}><span></span>Produtos que eu uso<span></span></p><h2>Na sua pele, <span className={"ouro it"}>só os melhores</span></h2></div>
<ul className={"marcas"}><li>Dior</li><li>Lancôme</li><li>MAC</li><li>Rare Beauty</li><li>Kohll Beauty</li></ul>
<p style={{ marginTop: "-18px", fontSize: "14px", color: "#6E4C4F" }}>Entre outros.</p>
</section>
<section className={"faixa bloco"} style={{ width: "100%" }}>
<div className={"cab"}><p className={"rot"}><span></span>Primeiro passo<span></span></p><h2>Como a gente <span className={"ouro it"}>começa</span></h2></div>
<ol className={"passos"}>
<li><span className={"num ouro"}>01</span><h3>Você responde algumas perguntas</h3></li>
<li><span className={"num ouro"}>02</span><h3>A gente marca a call pelo WhatsApp</h3></li>
<li><span className={"num ouro"}>03</span><h3>Na call, eu te passo o orçamento</h3></li>
</ol>
</section>
<section className={"faixa dupla sobremim"}>
<div className={"lado"}>
<p className={"rot"}><span></span>Sobre mim</p>
<h2>Prazer, <span className={"ql"}><span className={"ouro it"}>eu sou a Dayane</span></span></h2>
<p className={"lead"} style={{ maxWidth: "32ch" }}>Sou maquiadora, com estúdio na Barra da Tijuca. No seu casamento, eu cuido da maquiagem, do penteado e de cada detalhe, da prévia ao grande dia.</p>
<p className={"lead"} style={{ maxWidth: "32ch" }}>Quero que você se olhe no espelho e pense: “essa sou eu”.</p>
</div>
<div className={"foto"}><img loading="lazy" src={dayane} alt={"Dayane, maquiadora, de conjunto branco com cinto dourado"} style={{ objectPosition: "50% 12%" }} /></div>
</section>
<section className={"faixa"} style={{ width: "100%" }}>
<div className={"pain fim"}>
<div className={"lado"}>
<h2>Me conta <span className={"qc"}><span className={"ouro it"}>do seu casamento</span></span></h2>
<button type={"button"} className={"b cheio bt"} onClick={v.abrirQuiz}>Quero agendar minha call para orçamento</button>
</div>
<button type={"button"} className={"foto"} onClick={v.abrirFoto6} aria-label={"Ampliar: Dayane maquiando uma noiva de véu no jardim"}><img loading="lazy" src={noiva6} alt={""} style={{ objectPosition: "60% 25%" }} /></button>
</div>
</section>
</main>
<footer style={{ padding: "28px 24px", borderTop: "1px solid rgba(143,101,54,.28)" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "8px 32px", fontSize: "14px" }}>
<span style={{ fontFamily: "Italiana, Didot, serif", fontSize: "23px" }}>Dayane Maquiagem</span>
<div style={{ display: "flex", flexWrap: "wrap", gap: "4px 28px" }}><a href={"https://instagram.com/dayanemaquiagem"} target={"_blank"} rel={"noopener"} style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", textDecoration: "none" }}>@dayanemaquiagem</a><a href={"https://dayanemaquiagem.com.br"} style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", textDecoration: "none" }}>Outros serviços</a></div>
</div>
</footer>
{v.quiz ? (<>
<div role={"dialog"} aria-modal={"true"} aria-label={"Agendar call para orçamento de noiva"} style={{ position: "fixed", inset: "0", zIndex: "15", overflowY: "auto", backgroundColor: "#FBF5F0" }}>
<div style={{ maxWidth: "680px", minHeight: "100%", boxSizing: "border-box", margin: "0 auto", padding: "clamp(24px, 4vw, 48px) 24px", display: "flex", flexDirection: "column", gap: "clamp(36px, 7vh, 72px)" }}>
<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px" }}>
<span aria-live={"polite"} style={{ fontSize: "15px", color: "#6E4C4F" }}>{v.quizPasso}</span>
<button type={"button"} className={"b vazado"} onClick={v.fecharQuiz} style={{ flex: "none", minHeight: "48px", padding: "10px 24px", borderRadius: "999px", border: "1px solid #B58A50", backgroundColor: "transparent", color: "#4A2A30", fontFamily: "inherit", fontSize: "15px", cursor: "pointer" }}>Fechar</button>
</div>
{v.perguntando ? (<>
<form onSubmit={v.avancar} noValidate style={{ margin: "0", display: "flex", flexDirection: "column", gap: "32px" }}>
<h2 id={"pergunta"} className={"q-t"} style={{ margin: "0", fontFamily: "'Cormorant Garamond', Garamond, serif", fontWeight: "400", fontSize: "46px", lineHeight: "1.08" }}>{v.pergunta}</h2>
{v.explica ? (<><p style={{ margin: "-14px 0 0", color: "#6E4C4F", fontSize: "17px" }}>{v.explica}</p></>) : null}
{v.ehTexto ? (<><input className={"campo q-c"} type={"text"} aria-labelledby={"pergunta"} autoComplete={"off"} maxLength={120} value={v.resposta} onChange={v.digitar} placeholder={v.dica} style={{ width: "100%", boxSizing: "border-box", minHeight: "64px", padding: "14px 24px", borderRadius: "8px", border: "1px solid #B58A50", backgroundColor: "#FFFFFF", color: "#4A2A30", fontFamily: "'Cormorant Garamond', Garamond, serif", fontSize: "24px", lineHeight: "1.3" }} /></>) : null}
{v.ehData ? (<><input className={"campo q-c"} type={"date"} aria-labelledby={"pergunta"} min={v.hoje} value={v.resposta} onChange={v.digitar} style={{ width: "100%", boxSizing: "border-box", minHeight: "64px", padding: "14px 24px", borderRadius: "8px", border: "1px solid #B58A50", backgroundColor: "#FFFFFF", color: "#4A2A30", fontFamily: "'Cormorant Garamond', Garamond, serif", fontSize: "24px", lineHeight: "1.3" }} /></>) : null}
{v.ehHora ? (<><input className={"campo q-c"} type={"time"} aria-labelledby={"pergunta"} value={v.resposta} onChange={v.digitar} style={{ width: "100%", boxSizing: "border-box", minHeight: "64px", padding: "14px 24px", borderRadius: "8px", border: "1px solid #B58A50", backgroundColor: "#FFFFFF", color: "#4A2A30", fontFamily: "'Cormorant Garamond', Garamond, serif", fontSize: "24px", lineHeight: "1.3" }} /></>) : null}
{v.ehOpcao ? (<><div role={"group"} aria-labelledby={"pergunta"} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
{v.opcoes.map((op, i) => (<Fragment key={i}>
<button type={"button"} className={"opcao q-c"} onClick={op.escolher} aria-pressed={op.marcada} style={{ width: "100%", minHeight: "64px", padding: "14px 24px", borderRadius: "8px", border: `1px solid ${op.borda}`, backgroundColor: op.fundo, color: "#4A2A30", fontFamily: "'Cormorant Garamond', Garamond, serif", fontSize: "24px", lineHeight: "1.25", textAlign: "left", cursor: "pointer" }}>{op.texto}</button>
</Fragment>))}
</div></>) : null}
{v.erro ? (<><p role={"alert"} style={{ margin: "-12px 0 0", color: "#9A3324" }}>{v.erro}</p></>) : null}
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px" }}>
{v.temContinuar ? (<><button type={"submit"} className={"b cheio"} style={{ minHeight: "56px", padding: "14px 32px", border: "0", borderRadius: "999px", color: "#3B2C18", fontFamily: "inherit", fontSize: "13px", fontWeight: "500", letterSpacing: "0.14em", lineHeight: "1.5", textTransform: "uppercase", cursor: "pointer" }}>Continuar</button></>) : null}
{v.pular ? (<><button type={"button"} className={"b vazado"} onClick={v.pularPergunta} style={{ minHeight: "56px", padding: "14px 28px", border: "1px solid #B58A50", borderRadius: "999px", backgroundColor: "transparent", color: "#4A2A30", fontFamily: "inherit", fontSize: "13px", fontWeight: "500", letterSpacing: "0.14em", lineHeight: "1.5", textTransform: "uppercase", cursor: "pointer" }}>{v.pular}</button></>) : null}
{v.temVoltar ? (<><button type={"button"} onClick={v.voltarQuiz} style={{ minHeight: "48px", padding: "10px 16px", border: "0", backgroundColor: "transparent", color: "#7A5830", fontFamily: "inherit", fontSize: "15px", cursor: "pointer" }}>Voltar</button></>) : null}
</div>
</form>
</>) : null}
{v.conferindo ? (<>
<div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
<h2 className={"q-t"} style={{ margin: "0", fontFamily: "'Cormorant Garamond', Garamond, serif", fontWeight: "400", fontSize: "46px", lineHeight: "1.08" }}>Agora é só <span className={"ouro"} style={{ fontStyle: "italic", paddingRight: "0.06em" }}>me enviar</span></h2>
<dl style={{ margin: "0", borderTop: "1px solid #E6CDB9" }}>
{v.resumo.map((r, i) => (<Fragment key={i}>
<div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "2px 24px", padding: "14px 0", borderBottom: "1px solid #E6CDB9" }}><dt style={{ color: "#6E4C4F" }}>{r.nome}</dt><dd style={{ margin: "0", minWidth: "0", overflowWrap: "anywhere", fontFamily: "'Cormorant Garamond', Garamond, serif", fontSize: "22px", lineHeight: "1.3" }}>{r.valor}</dd></div>
</Fragment>))}
</dl>
<p style={{ margin: "0", color: "#6E4C4F" }}>Suas respostas já vão prontas no WhatsApp. A gente combina o horário da call por lá.</p>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px" }}>
<a className={"b cheio"} href={v.waNoiva} target={"_blank"} rel={"noopener"} style={{ display: "inline-flex", alignItems: "center", minHeight: "56px", boxSizing: "border-box", padding: "14px 32px", borderRadius: "999px", color: "#3B2C18", fontSize: "13px", fontWeight: "500", letterSpacing: "0.14em", lineHeight: "1.5", textTransform: "uppercase", textDecoration: "none" }}>Enviar no WhatsApp</a>
<button type={"button"} onClick={v.voltarQuiz} style={{ minHeight: "48px", padding: "10px 16px", border: "0", backgroundColor: "transparent", color: "#7A5830", fontFamily: "inherit", fontSize: "15px", cursor: "pointer" }}>Voltar</button>
</div>
</div>
</>) : null}
</div>
</div>
</>) : null}
{v.ampliada ? (<>
<div role={"dialog"} aria-modal={"true"} aria-label={"Foto ampliada"} style={{ position: "fixed", inset: "0", zIndex: "20", boxSizing: "border-box", padding: "24px", backgroundColor: "#FBF5F0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "20px" }}>
<img src={v.ampliada.src} alt={v.ampliada.alt} style={{ maxWidth: "100%", maxHeight: "calc(100vh - 130px)", minHeight: "0", objectFit: "contain", borderRadius: "4px" }} />
<button type={"button"} className={"b vazado"} onClick={v.fecharFoto} style={{ flex: "none", minHeight: "48px", padding: "10px 28px", borderRadius: "999px", border: "1px solid #B58A50", backgroundColor: "transparent", color: "#4A2A30", fontFamily: "inherit", fontSize: "15px", cursor: "pointer" }}>Voltar</button>
</div>
</>) : null}
</div>
  );
}
