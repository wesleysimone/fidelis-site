/* Gera as páginas estáticas do site FIDELIS a partir de scripts/conteudo.mjs.
 * Uso: node scripts/gerar-site.mjs   (sem dependências)
 * Cada página vira site/<caminho>/index.html → URLs amigáveis (/servicos/mei/).
 */
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as C from './conteudo.mjs';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const VERSAO = (readFileSync(join(RAIZ, 'kit', 'kit-config.js'), 'utf8').match(/versao:\s*'([^']+)'/) || [])[1] || '0.0.0';
const E = C.empresa;
const CARIMBO = `${VERSAO}.${Date.now().toString(36)}`; // muda a cada geração → navegador nunca usa CSS/JS velho

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pend = (rotulo) => `<span class="a-definir" title="Informação a ser fornecida pelo proprietário">${esc(rotulo)} a definir</span>`;
const ou = (valor, rotulo) => (valor ? esc(valor) : pend(rotulo));
const zap = (msg) => (E.whatsapp ? `https://wa.me/${E.whatsapp}?text=${encodeURIComponent(msg)}` : '');

const ICONES = {
  mei: '<path d="M3 9l1.5-5h15L21 9M3 9h18M3 9c0 1.7 1.3 3 3 3s3-1.3 3-3m0 0c0 1.7 1.3 3 3 3s3-1.3 3-3m0 0c0 1.7 1.3 3 3 3s3-1.3 3-3M5 12v8h14v-8M10 20v-5h4v5"/>',
  empresa: '<path d="M4 21V5l8-3 8 3v16M9 21v-5h6v5M8 9h2M14 9h2M8 13h2M14 13h2"/>',
  ir: '<path d="M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h6"/>',
  pessoas: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14.2c2.9.3 5 2.6 5 5.8"/>',
  grafico: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  calc: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h2M12 11h0M16 11h0M8 15h2M12 15h0M16 15h0M8 19h2M12 19h4"/>',
  celular: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  financeiro: '<path d="M3 7h15a3 3 0 0 1 3 3v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7l11-4 2 4M16 13.5h2"/>',
  limite: '<path d="M4 18a8 8 0 1 1 16 0M12 18l4-6M2 18h20"/>',
  crescimento: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
  agenda: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8.5 15l2.5 2.5 4.5-4.5"/>',
  relatorio: '<path d="M6 2h9l5 5v15H6zM14 2v6h6M9.5 18v-3M12.5 18v-5M15.5 18v-2"/>',
  dinheiro: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 10v4M18 10v4"/>',
  sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  maleta: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12.5h18M11 12.5v2h2v-2"/>',
  custo: '<circle cx="9" cy="7" r="3.5"/><path d="M2 21c0-3.9 3.1-7 7-7 1.4 0 2.7.4 3.8 1.1"/><circle cx="18" cy="17" r="4"/><path d="M18 15v4"/>',
  balanca: '<path d="M12 3v18M8 21h8M5 7h14M5 7l-3 7c0 1.7 1.3 2.5 3 2.5s3-.8 3-2.5zM19 7l-3 7c0 1.7 1.3 2.5 3 2.5s3-.8 3-2.5z"/>',
  chat: '<path d="M4 5h16v11H9l-5 4zM9 9.5h6M9 12.5h4"/>',
  usuario: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  suporte: '<path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H4zM17 14h3v5h-3zM20 19c0 1.7-1.6 2.5-4 2.5h-2"/>',
  local: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  online: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',
  email: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3.5 6l8.5 7 8.5-7"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  cadeado: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4M12 15v2"/>',
  percentual: '<path d="M19 5L5 19M7 9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM17 19.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"/>',
  alerta: '<path d="M12 3l9.5 17H2.5zM12 10v4.5M12 17.5v.01"/>',
  editar: '<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>',
  recibo: '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2zM9 7h6M9 11h6M9 15h4"/>',
  externo: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  fidelidade: '<path d="M12 2.5l8 3v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10v-6zM8.5 12l2.5 2.5 4.5-4.5"/>',
  honestidade: '<path d="M2 12c2.6-4.4 6-6.6 10-6.6s7.4 2.2 10 6.6c-2.6 4.4-6 6.6-10 6.6S4.6 16.4 2 12z"/><circle cx="12" cy="12" r="3"/>',
  estrela: '<path d="M12 3l2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3 1.2-6.2L3 9.5l6.3-.8z"/>',
  cruz: '<path d="M12 2.5v19M6.5 8h11"/>',
  coluna: '<path d="M4.5 4h15M6 6.8h12M8 6.8v11.5M12 6.8v11.5M16 6.8v11.5M5.5 18.3h13M4 21h16"/>',
  arco: '<path d="M3 20.5C6.5 10 13 5.5 20.5 4M15.5 2.8l5 1.2-2.3 4.6"/>'
};
const icone = (n) => `<div class="ic" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONES[n] || ICONES.grafico}</svg></div>`;
const selo = (s) => ({ consulta: '<span class="selo">Sob consulta</span>', futuro: '<span class="selo selo-futuro">Em breve</span>', 'em-breve': '<span class="selo selo-futuro">Em breve</span>', dev: '<span class="selo selo-futuro">Em desenvolvimento</span>', teste: '<span class="selo selo-futuro">Em validação</span>' }[s] || '');

/* ---------- moldura comum ---------- */
function moldura(pg, corpo) {
  const prof = pg.caminho ? pg.caminho.split('/').filter(Boolean).length : 0;
  const p = prof ? '../'.repeat(prof) : './';
  const L = (href) => p + href;
  const atual = (href) => (href === pg.caminho || (href && pg.caminho.startsWith(href) && href !== '')) ? ' aria-current="page"' : '';
  const nav = C.menu.map((m) => m.botao
    ? `<a class="btn btn-peq ${m.botao === 'ouro' ? 'btn-ouro' : 'btn-linha'}" href="${L(m.href)}"${atual(m.href)}>${esc(m.rotulo)}</a>`
    : `<a href="${L(m.href)}"${atual(m.href)}>${esc(m.rotulo)}</a>`).join('\n        ');
  const whatsTopo = E.whatsapp
    ? `<a class="btn btn-peq btn-whats js-whats" aria-label="WhatsApp" href="${zap('Olá! Vim pelo site da FIDELIS.')}"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9 3 3.3 8.6 3.3 15.5c0 2.4.7 4.7 2 6.7L3 29l7-2.2c1.9 1 4 1.6 6 1.6 7 0 12.7-5.6 12.7-12.5S23 3 16 3z"/></svg><span>WhatsApp</span></a>`
    : `<a class="btn btn-peq btn-whats" aria-label="WhatsApp" href="${L('proposta/')}" title="Fale com a FIDELIS"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9 3 3.3 8.6 3.3 15.5c0 2.4.7 4.7 2 6.7L3 29l7-2.2c1.9 1 4 1.6 6 1.6 7 0 12.7-5.6 12.7-12.5S23 3 16 3z"/></svg><span>WhatsApp</span></a>`;
  const titulo = pg.seo || (pg.caminho ? `${pg.titulo} | ${E.nomeCompleto}` : `${E.nomeCompleto} | ${E.cidade}`);
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(titulo)}</title>
  <meta name="description" content="${esc(pg.descricao)}">
  <meta name="robots" content="noindex">
  <link rel="canonical" href="${C.urlBase}${pg.caminho}">
  <meta name="theme-color" content="#081d30">
  <link rel="manifest" href="${L('manifest.webmanifest')}">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-title" content="FIDELIS">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
  <link rel="icon" type="image/png" sizes="32x32" href="${L('assets/favicon-32.png')}">
  <link rel="apple-touch-icon" href="${L('assets/apple-touch-icon.png')}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:title" content="${esc(titulo)}">
  <meta property="og:description" content="${esc(pg.descricao)}">
  <meta property="og:image" content="${C.urlBase}assets/og-fidelis.jpg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${L('estilo.css')}?v=${CARIMBO}">
  <link rel="stylesheet" href="${L('kit/kit.css')}?v=${CARIMBO}">
</head>
<body data-pagina="${esc(pg.area)}">
  <a class="pular" href="#conteudo">Pular para o conteúdo</a>
  <header class="topo">
    <div class="topo-in">
      <a class="marca" href="${L('')}" aria-label="FIDELIS — página inicial">
        <img src="${L('assets/simbolo-dourado-160.png')}" alt="" width="34" height="37">
        <span><b>FIDELIS</b><small>Contabilidade &amp; Consultoria</small></span>
      </a>
      <button class="menu-btn" id="menu-btn" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button>
      <nav class="menu" id="menu" aria-label="Menu principal">
        ${nav}
        ${whatsTopo}
      </nav>
    </div>
  </header>

  <main id="conteudo">
${corpo(L)}
  </main>

  <footer class="rodape">
    <div class="rodape-in">
      <div class="rod-col">
        <div class="marca"><img src="${L('assets/simbolo-dourado-160.png')}" alt="" width="34" height="37"><span><b>FIDELIS</b><small>Contabilidade &amp; Consultoria</small></span></div>
        <p class="rod-slogan">${esc(E.slogan)}.</p>
        <p>${esc(E.cidade)}</p>
        <p>Atendimento online</p>
${(E.redes || []).filter((r) => r.url).map((r) => `        <p><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.nome)}</a></p>\n`).join('')}      </div>
      <div class="rod-col">
        <h2>Nossos serviços</h2>
${C.rodapeServicos.map(([t, href]) => `        <p><a href="${L(href)}">${esc(t)}</a></p>`).join('\n')}
      </div>
      <div class="rod-col">
        <h2>Atendimento</h2>
        <p><a href="${L('contato/')}">Central de Atendimento</a></p>
        <p><a href="${L('proposta/')}">Solicitar proposta</a></p>
        <p><a href="${L('area-do-cliente/')}">Área do cliente</a></p>
        ${E.email ? `<p>E-mail: <a href="mailto:${esc(E.email)}">${esc(E.email)}</a></p>` : ''}
        ${E.whatsapp ? `<p>WhatsApp: <a class="js-whats" href="${zap('Olá! Vim pelo site da FIDELIS.')}">${esc(E.telefone || E.whatsapp)}</a></p>` : ''}
        ${E.telefone && !E.whatsapp ? `<p>Telefone: <a href="tel:+${esc(E.telefone.replace(/\D/g, ''))}">${esc(E.telefone)}</a></p>` : ''}
        ${E.horario ? `<p>${esc(E.horario)}</p>` : ''}
      </div>
      <div class="rod-col">
        <h2>Institucional</h2>
        <p><a href="${L('sobre/')}">Sobre a FIDELIS</a></p>
        <p><a href="${L('privacidade/')}">Política de privacidade</a></p>
        <p><a href="${L('termos/')}">Termos de uso</a></p>
        <p><a href="#" data-instalar class="link-instalar">Adicionar o site FIDELIS à tela inicial</a></p>
      </div>
      <div class="rod-legal">
        ${/* espaço da identificação empresarial: cada linha só aparece quando o dado for cadastrado */ ''}${E.razaoSocial || E.cnpj ? `<p>${[E.razaoSocial && esc(E.razaoSocial), E.cnpj && 'CNPJ ' + esc(E.cnpj)].filter(Boolean).join(' · ')}</p>` : ''}
        ${E.responsavel || E.crc ? `<p>${[E.responsavel && 'Responsável técnico: ' + esc(E.responsavel), E.crc && esc(E.crc)].filter(Boolean).join(' · ')}</p>` : ''}
        ${E.endereco ? `<p>${esc(E.endereco)}</p>` : ''}
        <p class="aviso-prot">Protótipo para aprovação · conteúdo em revisão · v${VERSAO}</p>
      </div>
    </div>
  </footer>
${E.whatsapp ? `  <a class="whats-flutuante js-whats" href="${zap('Olá! Vim pelo site da FIDELIS.')}" aria-label="Falar pelo WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9 3 3.3 8.6 3.3 15.5c0 2.4.7 4.7 2 6.7L3 29l7-2.2c1.9 1 4 1.6 6 1.6 7 0 12.7-5.6 12.7-12.5S23 3 16 3z"/></svg></a>\n` : ''}
  <script src="${L('dados.js')}?v=${CARIMBO}"></script>
  <script src="${L('app.js')}?v=${CARIMBO}"></script>
  <script src="${L('kit/pwa.js')}?v=${CARIMBO}"></script>
${(pg.scripts || []).map((x) => `  <script src="${L(x)}?v=${CARIMBO}"></script>\n`).join('')}
  <!-- KIT PROTÓTIPO (remover na versão final) -->
  <script src="${L('kit/kit-config.js')}?v=${CARIMBO}"></script>
  <script src="${L('kit/kit-core.js')}?v=${CARIMBO}"></script>
  <script src="${L('kit/kit-equipe.js')}?v=${CARIMBO}"></script>
  <script src="${L('kit/kit-sugestoes.js')}?v=${CARIMBO}"></script>
  <script src="${L('kit/kit-testes.js')}?v=${CARIMBO}"></script>
  <script src="${L('kit/kit-casos.js')}?v=${CARIMBO}"></script>
</body>
</html>
`;
}

/* ---------- blocos reutilizáveis ---------- */
const cab = (sobre, titulo, texto, extra = '') => `
    <div class="cab ${extra}">
      <p class="sobre-titulo">${esc(sobre)}</p>
      <h2>${esc(titulo)}</h2>${texto ? `\n      <p class="cab-txt">${texto}</p>` : ''}
    </div>`;

const topoPagina = (sobre, titulo, texto, extra = '') => `
    <section class="pg-topo${extra ? ' ' + extra : ''}">
      <div class="pg-topo-in">
        <p class="sobre-titulo">${esc(sobre)}</p>
        <h1>${esc(titulo)}</h1>
        ${texto ? `<p>${texto}</p>` : ''}
      </div>
    </section>`;

const cardsGrupos = (L) => `
      <div class="cards cards-4">
${C.gruposServicos.map((g) => g.pagina
  ? `        <article class="card card-duplo">
          ${icone(g.icone)}
          <h3>${esc(g.titulo)}</h3>
          <p>${esc(g.resumo)}</p>
          <span class="card-acoes"><a class="mais" href="${L(g.pagina)}">Conheça as soluções para MEI →</a><a class="mais" href="${L('proposta/?interesse=' + g.id)}">Solicitar proposta →</a></span>
        </article>`
  : `        <a class="card card-link" href="${L(`servicos/${g.id}/`)}">
          ${icone(g.icone)}
          <h3>${esc(g.titulo)}</h3>
          <p>${esc(g.resumo)}</p>
          <span class="mais">Ver serviços →</span>
        </a>`).join('\n')}
      </div>`;

const blocoApp = (L) => `
    <section class="secao secao-marinho" id="fidelis-mei">
      <div class="app-in">
        <div>
          <p class="sobre-titulo app-marca"><img src="${L('assets/simbolo-dourado-160.png')}" alt="" width="31" height="34">FIDELIS MEI ${selo('dev')}</p>
          <h2>Seu negócio organizado na palma da mão.</h2>
          <p class="cab-txt">Organize suas finanças, acompanhe seu faturamento e mantenha suas obrigações em dia com o FIDELIS MEI.</p>
          <p class="cab-txt"><b>Incluso nos planos de acompanhamento contábil elegíveis da FIDELIS, sem cobrança adicional.</b> Também poderá ser contratado separadamente.</p>
          <div class="hero-acoes"><a class="btn btn-ouro" href="${L('fidelis-mei/#aplicativo')}">Conheça o FIDELIS MEI</a></div>
        </div>
        <div>
          <ul class="lista-recursos lista-recursos-ic">
${C.inicioApp.map(([ic, t, d]) => `            <li><svg viewBox="0 0 24 24" aria-hidden="true">${ICONES[ic]}</svg><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('\n')}
          </ul>
          <p class="nota-prevista">Funcionalidades previstas para a primeira versão do aplicativo.</p>
        </div>
      </div>
    </section>`;

// Ferramentas: gratuitas (demonstração, com link) e exclusivas para clientes (sem link: em preparação para a área do cliente)
const FERR_PUB = C.ferramentas.filter((f) => f.acesso === 'publico');
const FERR_CLI = C.ferramentas.filter((f) => f.acesso === 'cliente');
const cardGratis = (L, f, t = f.card[0], d = f.card[1]) => `        <a class="card card-link card-ferr3 card-gratis" id="${f.slug}" href="${L('ferramentas/' + f.slug + '/')}">
          ${icone(f.icone)}
          <div class="cf-txt">
            <span class="tag-acesso tag-gratis">Gratuita</span>
            <h3>${esc(t)}</h3>
            <p>${esc(d)}</p>
            <span class="cf-rodape"><span class="btn btn-ouro btn-peq">Experimentar ferramenta</span>${f.situacao === 'teste' ? '<small class="cf-valid">Em validação</small>' : ''}</span>
          </div>
        </a>`;
const cardExclusiva = (f, t = f.card[0], d = f.card[1]) => `        <article class="card card-ferr3 card-excl" id="${f.slug}">
          ${icone(f.icone)}
          <div class="cf-txt">
            <span class="tag-acesso tag-excl"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONES.cadeado}</svg>Exclusiva para clientes</span>
            <h3>${esc(t)}</h3>
            <p>${esc(d)}</p>
            <span class="cf-rodape"><small class="cf-valid">Em preparação</small></span>
          </div>
        </article>`;
const avisoValidacao = (extra = '') => FERR_PUB.some((f) => f.situacao === 'teste') ? `<p class="nota nota-valid">As ferramentas marcadas “Em validação” estão em revisão técnica: os resultados são preliminares e servem como estimativa.${extra}</p>` : '';

const ferramentasInicio = (L) => `
      ${cab('Tecnologia FIDELIS', 'Conheça nossas ferramentas e soluções digitais', 'Experimente gratuitamente algumas de nossas ferramentas. A FIDELIS também está desenvolvendo ferramentas exclusivas para seus clientes.')}
      <div class="cards cards-ferr2">
${FERR_PUB.map((f) => cardGratis(L, f)).join('\n')}
      </div>
      ${avisoValidacao()}`;

const blocoDuvidas = (lista = C.duvidas, grupo = 'duvidas') => `
      <div class="faq">
${lista.map(([q, r]) => `        <details name="${grupo}"><summary>${esc(q)}</summary><p>${esc(r)}</p></details>`).join('\n')}
      </div>`;

const duvidasChamada = (L) => `
      <div class="faq-mais">
        <div><b>Ainda tem dúvidas?</b><span>Nossa equipe está à disposição para orientar você.</span></div>
        <a class="btn btn-ouro${E.whatsapp ? ' js-whats' : ''}" href="${E.whatsapp ? zap('Olá! Tenho uma dúvida para a FIDELIS.') : L('contato/')}">Fale com a FIDELIS</a>
      </div>`;

const simbolosIcones = (lista) => `
        <ul class="simbolos simbolos-ic">
${lista.map(([ic, t, d]) => `          <li><svg viewBox="0 0 24 24" aria-hidden="true">${ICONES[ic]}</svg><div><b>${esc(t)}</b><span>${esc(d)}</span></div></li>`).join('\n')}
        </ul>`;

// Bloco de atendimento único do site (textos em conteudo.mjs › blocoAtendimento)
const A = C.blocoAtendimento;
const chamada = (L, titulo = A.titulo, texto = A.texto) => `
    <section class="secao chamada">
      <div class="chamada-in">
        <h2>${esc(titulo)}</h2>
        <p>${esc(texto)}</p>
        <div class="chamada-botoes">
          <a class="btn btn-ouro" href="${L('proposta/')}">${esc(A.botaoProposta)}</a>
          <a class="btn btn-contador${E.whatsapp ? ' js-whats' : ''}" href="${E.whatsapp ? zap(A.mensagemWhats) : L('contato/')}"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9 3 3.3 8.6 3.3 15.5c0 2.4.7 4.7 2 6.7L3 29l7-2.2c1.9 1 4 1.6 6 1.6 7 0 12.7-5.6 12.7-12.5S23 3 16 3z"/></svg>${esc(A.botaoContador)}</a>
        </div>
        <p class="chamada-selos">${A.selos.map((x) => `<span>${esc(x)}</span>`).join('<i aria-hidden="true">•</i>')}</p>
      </div>
    </section>`;

/* ---------- páginas ---------- */
const paginas = [];
const pagina = (caminho, area, titulo, descricao, corpo, seo) => paginas.push({ caminho, area, titulo, descricao, corpo, seo });

// INÍCIO
pagina('', 'Início', 'Início', 'Contabilidade e consultoria em Brasília para MEI, empresas e pessoas físicas: abertura e regularização, Imposto de Renda, consultoria trabalhista e o aplicativo FIDELIS MEI.', (L) => `
    <section class="hero">
      <div class="hero-in">
        <div class="hero-txt">
          <p class="sobre-titulo">${esc(E.nomeCompleto)}</p>
          <h1>Segurança para o seu negócio. <em>Confiança para o seu futuro.</em></h1>
          <p class="hero-sub">Soluções contábeis, tributárias e trabalhistas para quem deseja empreender com tranquilidade, organização e segurança.</p>
          <div class="hero-acoes">
            <a class="btn btn-ouro" href="${L('servicos/')}" id="hero-servicos">Conheça nossos serviços</a>
            <a class="btn btn-linha" href="${L('proposta/')}">Solicitar proposta</a>
          </div>
        </div>
        <div class="hero-simbolo"><img src="${L('assets/simbolo-dourado.png')}" alt="Símbolo da FIDELIS: letra F dourada com cruz, coluna e arco ascendente" width="550" height="600"></div>
      </div>
    </section>

    <section class="secao" id="necessidades">
      ${cab('Como podemos ajudar', 'Do que você precisa?')}
      <div class="necessidades">
${C.necessidades.map((n) => `        <a href="${L(n.href)}">${esc(n.rotulo)}<span aria-hidden="true">→</span></a>`).join('\n')}
      </div>
    </section>

    <section class="secao secao-creme" id="servicos">
      ${cab('Nossos serviços', 'Soluções contábeis para pessoas e empresas.', 'Oferecemos soluções contábeis, tributárias e trabalhistas para microempreendedores, empresas e pessoas físicas, com segurança, responsabilidade e atendimento personalizado.')}
      <div class="cards cards-4 cards-inicio">
${C.inicioServicos.map((g) => `        <a class="card card-link" href="${L(g.href || `servicos/${g.id}/`)}">
          ${icone(g.icone)}
          <h3>${esc(g.titulo)}</h3>
          <p>${esc(g.texto)}</p>
          <span class="mais">${esc(g.botao)} →</span>
        </a>`).join('\n')}
      </div>
    </section>
${blocoApp(L)}

    <section class="secao" id="ferramentas">
${ferramentasInicio(L)}
      <p class="centro"><a class="btn btn-linha-escura" href="${L('ferramentas/')}">Conheça nossas soluções tecnológicas</a></p>
    </section>

    <section class="secao secao-creme" id="institucional">
      <div class="prop-in">
        <div class="prop-txt">
          <p class="sobre-titulo">Quem somos</p>
          <h2>FIDELIS: contabilidade com propósito e compromisso.</h2>
          <p>FIDELIS vem do latim e significa fiel, leal e digno de confiança.</p>
          <p>Nascemos com o propósito de oferecer soluções contábeis, tributárias e trabalhistas, unindo conhecimento técnico, tecnologia e atendimento personalizado.</p>
          <p>Nossa atuação é fundamentada em princípios cristãos, que se refletem na honestidade, na responsabilidade, na ética e no compromisso com cada cliente.</p>
          <p>Acreditamos que a contabilidade vai além dos números: é uma ferramenta de segurança, organização e crescimento.</p>
          <p><a class="link-seta" href="${L('sobre/')}">Conheça a FIDELIS →</a></p>
        </div>
${simbolosIcones(C.inicioSimbolos)}
      </div>
    </section>

    <section class="secao" id="duvidas">
      ${cab('Perguntas frequentes', 'Como podemos ajudar você?', 'Esclareça as principais dúvidas sobre nossos serviços, atendimento e soluções contábeis.')}
${blocoDuvidas()}
${duvidasChamada(L)}
    </section>
${chamada(L)}`);

// SOBRE
pagina('sobre/', 'Sobre', 'Sobre a FIDELIS', 'Conheça a FIDELIS – Contabilidade & Consultoria: significado do nome, propósito, valores cristãos e compromisso com os clientes.', (L) => `
${topoPagina('Sobre a FIDELIS', 'Fiel, leal e digno de confiança', 'FIDELIS é uma expressão de origem latina que representa a essência do nosso trabalho. Inspirados em princípios cristãos, unimos conhecimento técnico, ética e responsabilidade para oferecer soluções contábeis com excelência, transparência e compromisso com cada cliente.')}
    <section class="secao">
      <div class="prop-in">
        <div class="prop-txt">
          <h2>Nosso propósito</h2>
          <p>Nosso propósito é servir pessoas e empresas por meio de uma contabilidade ética, responsável e comprometida com o desenvolvimento de cada cliente.</p>
          <p>Inspirados em princípios cristãos, unimos conhecimento técnico, atendimento humanizado e tecnologia para simplificar obrigações, orientar decisões e contribuir para um crescimento sólido e sustentável.</p>
          ${E.responsavel ? `<h2>Responsável técnico</h2>
          <p>${esc(E.responsavel)}${E.crc ? ' · ' + esc(E.crc) : ''}</p>` : ''}
        </div>
${simbolosIcones(C.sobreSimbolos)}
      </div>
    </section>
    <section class="secao secao-creme">
      ${cab('Valores', 'O que orienta o nosso trabalho', 'Princípios cristãos que orientam nossas decisões, nossos relacionamentos e a maneira como exercemos a contabilidade.')}
      <ul class="valores">
${C.sobreValores.map(([ic, t, d]) => `        <li><svg viewBox="0 0 24 24" aria-hidden="true">${ICONES[ic]}</svg><div><b>${esc(t)}</b><span>${esc(d)}</span></div></li>`).join('\n')}
      </ul>
    </section>
    <section class="secao">
      ${cab('Compromisso', 'Tecnologia a serviço da contabilidade', 'Acreditamos que a tecnologia deve simplificar processos, facilitar o acesso às informações e aproximar o contador de seus clientes.</p>\n      <p class="cab-txt">Por isso, investimos no desenvolvimento de ferramentas próprias que contribuem para a organização, a produtividade e a prevenção de riscos, sem abrir mão da responsabilidade técnica, da segurança das informações e do atendimento humanizado.</p>\n      <p class="cab-txt">A tecnologia potencializa nosso trabalho, mas nunca substitui o conhecimento e a análise profissional.')}
    </section>
${chamada(L)}`);

// SERVIÇOS (visão geral)
pagina('servicos/', 'Serviços', 'Nossos serviços', 'Serviços contábeis da FIDELIS em Brasília: MEI, abertura e regularização de empresas, Imposto de Renda e consultoria trabalhista com auditoria de folha.', (L) => `
${topoPagina('Nossos serviços', 'Como a FIDELIS pode ajudar', 'Escolha a área para ver os serviços em detalhes.')}
    <section class="secao">
${cardsGrupos(L)}
    </section>
${chamada(L)}`);

// SERVIÇOS (uma página por grupo)
for (const g of C.gruposServicos.filter((x) => !x.pagina)) {
  pagina(`servicos/${g.id}/`, 'Serviços', g.titulo, `${g.titulo} — ${g.resumo} FIDELIS Contabilidade & Consultoria, ${E.cidade}.`, (L) => `
${topoPagina('Nossos serviços', g.titulo, esc(g.resumo))}
    <section class="secao">
      <ul class="lista-servicos" data-grupo="${g.id}">
${g.itens.filter(([, s]) => s !== 'inativo').map(([n, s, ancora]) => `        <li${ancora ? ` id="${ancora}"` : ''}><span>${esc(n)}</span>${selo(s)}</li>`).join('\n')}
      </ul>
      <p class="nota">Os serviços são contratados com escopo e honorários definidos em proposta por escrito.</p>
    </section>
${chamada(L, 'Quer uma proposta para este serviço?', 'Conte a sua situação. Respondemos com o escopo, os prazos e os honorários.')}`);
}

// FIDELIS MEI — central de soluções para o microempreendedor (une o antigo Espaço MEI, /servicos/mei/ e a página do aplicativo)
const Lp = (L, assunto) => L('proposta/?interesse=' + assunto);
pagina('fidelis-mei/', 'FIDELIS MEI', 'FIDELIS MEI', 'Soluções para microempreendedores: abertura e regularização de MEI, acompanhamento contábil, declaração anual, controle de faturamento e aplicativo de gestão FIDELIS MEI.', (L) => `
    <section class="pg-topo">
      <div class="pg-topo-in">
        <p class="sobre-titulo">FIDELIS MEI</p>
        <h1>Tudo o que seu MEI precisa para crescer com segurança.</h1>
        <p>Da formalização ao crescimento do seu negócio, a FIDELIS oferece serviços contábeis, orientação especializada e soluções tecnológicas para facilitar sua rotina como microempreendedor.</p>
        <div class="hero-acoes topo-acoes">
          <a class="btn btn-ouro" href="#abertura">Quero abrir meu MEI</a>
          <a class="btn btn-linha" href="#servicos">Já sou MEI</a>
          <a class="btn btn-linha" href="#aplicativo">Conheça nosso aplicativo</a>
        </div>
      </div>
    </section>

    <nav class="nav-interna" aria-label="Seções desta página">
      <div class="nav-interna-in">
${[['abertura', 'Abertura'], ['servicos', 'Serviços'], ['aplicativo', 'Aplicativo'], ['planos', 'Planos'], ['obrigacoes', 'Obrigações'], ['ferramentas', 'Ferramentas'], ['servicos-oficiais', 'Links oficiais'], ['perguntas-frequentes', 'Dúvidas']].map(([id, t]) => `        <a href="#${id}">${t}</a>`).join('\n')}
      </div>
    </nav>

    <section class="secao" id="abertura">
      ${cab('Quero abrir meu MEI', 'Comece seu negócio com orientação e segurança.', 'A FIDELIS auxilia você desde a análise da sua atividade até a formalização do MEI, orientando sobre as condições de enquadramento e as responsabilidades do microempreendedor.', 'cab-esq')}
      <ol class="etapas">
${C.meiEtapas.map(([t, d], i) => `        <li><span class="etapa-n" aria-hidden="true">${i + 1}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('\n')}
      </ol>
      <p class="info-transp"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M12 11v6M12 7.5v.01"/></svg><span>A formalização do MEI pode ser realizada gratuitamente pelos canais oficiais do governo. Os honorários da FIDELIS correspondem aos serviços profissionais de orientação, análise e acompanhamento contratados.</span></p>
      <p><a class="btn btn-ouro" href="${Lp(L, 'mei-abertura')}">Quero ajuda para abrir meu MEI</a></p>
    </section>

    <section class="secao secao-creme" id="servicos">
      ${cab('Já sou MEI', 'Cuide do seu MEI em cada etapa do negócio.', 'Oferecemos soluções para manter seu negócio organizado, regularizar pendências e orientar seu crescimento.', 'cab-esq')}
      <div class="cards cards-3 cards-mei">
${C.meiServicos.map(([ic, t, d, a]) => `        <article class="card">
          ${icone(ic)}
          <h3>${esc(t)}</h3>
          <p>${esc(d)}</p>
          <a class="mais" href="${Lp(L, a)}">Solicitar atendimento →</a>
        </article>`).join('\n')}
      </div>
      <p class="nota nota-mei">Também orientamos sobre a <b>emissão de notas fiscais</b> do MEI. <a href="${Lp(L, 'mei-notas')}">Solicitar orientação →</a></p>
    </section>

    <section class="secao secao-marinho" id="aplicativo">
      <div class="app-cab">
        <img src="${L('assets/simbolo-dourado-160.png')}" alt="Emblema da FIDELIS: letra F com cruz, coluna e arco ascendente" width="73" height="80">
        <div>
          <p class="sobre-titulo">Aplicativo FIDELIS MEI ${selo('dev')}</p>
          <h2>Seu negócio organizado na palma da mão.</h2>
          <p class="cab-txt">O aplicativo FIDELIS MEI está sendo desenvolvido para facilitar a organização financeira, o acompanhamento do faturamento e o controle das obrigações do microempreendedor, reunindo ferramentas úteis em um único ambiente.</p>
        </div>
      </div>
      <h3 class="app-sub">Funcionalidades previstas</h3>
      <ul class="app-func">
${C.meiApp.map(([ic, t, d, sit]) => `        <li><svg viewBox="0 0 24 24" aria-hidden="true">${ICONES[ic]}</svg><div><b>${esc(t)}</b><span>${esc(d)}</span><small class="sit sit-${sit}">${sit === 'dev' ? 'Em desenvolvimento' : 'Versão futura'}</small></div></li>`).join('\n')}
      </ul>
      <p class="nota-prevista">O aplicativo ainda não foi lançado: nenhuma funcionalidade está disponível ao público. Não há automações fiscais; os pagamentos são registrados pelo próprio usuário.</p>
      <div class="hero-acoes"><a class="btn btn-ouro" href="${Lp(L, 'app-interesse')}">Tenho interesse no aplicativo</a><a class="btn btn-linha" href="#planos">Ver formas de acesso</a></div>
    </section>

    <section class="secao" id="planos">
      ${cab('Planos e formas de acesso', 'Escolha a solução ideal para o seu MEI.', 'O acompanhamento contábil é o principal serviço da FIDELIS. O aplicativo também poderá ser contratado separadamente.')}
      <div class="planos-mei">
${C.meiPlanos.map((p) => `        <article class="plano-mei${p.destaque ? ' plano-mei-destaque' : ''}">
          ${p.destaque ? '<span class="plano-tag">Acompanhamento profissional</span>' : '<span class="plano-tag plano-tag-claro">Somente o aplicativo</span>'}
          <h3>${esc(p.nome)}</h3>
          <p class="plano-para">${esc(p.para)}</p>
          <p class="plano-rot">Benefícios previstos</p>
          <ul>${p.itens.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
          ${p.aviso ? `<p class="plano-aviso"><b>Importante:</b> ${esc(p.aviso)}</p>` : ''}
          <p class="plano-preco">${esc(p.preco)}</p>
          <a class="btn ${p.destaque ? 'btn-ouro' : 'btn-linha-escura'}" href="${Lp(L, p.assunto)}">${esc(p.botao)}</a>
        </article>`).join('\n')}
      </div>
      <p class="nota nota-planos">Os benefícios seguem as condições do plano contratado. Serviços avulsos não incluem acesso permanente ao aplicativo. Nenhuma cobrança é feita por este site.</p>
    </section>

    <section class="secao secao-creme" id="obrigacoes">
      ${cab('Principais obrigações do MEI', 'Mantenha suas obrigações em dia.', 'Conheça algumas das principais responsabilidades do microempreendedor individual e organize sua rotina empresarial.', 'cab-esq')}
      <ul class="obrigacoes">
${C.meiObrigacoes.map(([ic, t, d]) => `        <li><svg viewBox="0 0 24 24" aria-hidden="true">${ICONES[ic]}</svg><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join('\n')}
      </ul>
      <p class="nota">Valores, limites e prazos mudam conforme a legislação. Confira sempre nos canais oficiais abaixo ou fale com a FIDELIS.</p>
    </section>

    <section class="secao" id="ferramentas">
      ${cab('Ferramentas para o MEI', 'Planeje seu negócio com as ferramentas da FIDELIS.', '')}
      <div class="cards cards-ferr3">
${C.meiFerramentas.map(([slug, t, d]) => { const f = C.ferramentas.find((x) => x.slug === slug); return f.acesso === 'publico' ? cardGratis(L, f, t, d) : cardExclusiva(f, t, d); }).join('\n')}
      </div>
      ${avisoValidacao(' As ferramentas com cadeado estão sendo preparadas para os clientes FIDELIS.')}
      <p class="centro"><a class="btn btn-linha-escura" href="${L('ferramentas/')}">Conheça todas as ferramentas</a></p>
    </section>

    <section class="secao secao-creme" id="servicos-oficiais">
      ${cab('Serviços oficiais', 'Acesse os serviços oficiais do MEI.', 'Reunimos os principais canais governamentais para facilitar o acesso às suas obrigações e informações empresariais.', 'cab-esq')}
      <ul class="links-oficiais links-compactos">
${C.linksOficiais.map(([t, u, d]) => `        <li><a href="${u}" target="_blank" rel="noopener"><span><b>${esc(t)}</b><small>${esc(d)}</small></span><svg class="ic-externo" viewBox="0 0 24 24" aria-hidden="true">${ICONES.externo}</svg><span class="sr">(abre o site oficial em nova aba)</span></a></li>`).join('\n')}
      </ul>
      <p class="info-transp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l8 3v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10v-6z"/></svg><span>Os serviços serão acessados diretamente nos canais oficiais do governo. A FIDELIS não solicita nem armazena sua senha gov.br.</span></p>
    </section>

    <section class="secao" id="perguntas-frequentes">
      ${cab('Perguntas frequentes sobre MEI', 'Dúvidas do microempreendedor', '')}
${blocoDuvidas(C.duvidasMei, 'duvidas-mei')}
    </section>
${chamada(L, 'Conte com a FIDELIS em cada etapa do seu negócio.', 'Seja para abrir, regularizar, organizar ou expandir seu MEI, estamos à disposição para orientar você e apresentar a solução adequada às suas necessidades.')}`, 'FIDELIS MEI | Abertura, Regularização, Contabilidade e Gestão MEI');

// FERRAMENTAS (sugestões #007 a #009 de 03/12/2026)
pagina('ferramentas/', 'Ferramentas', 'Ferramentas', 'Tecnologia FIDELIS: experimente gratuitamente a calculadora de salário líquido e o simulador de faturamento MEI, e conheça as ferramentas exclusivas em preparação para clientes.', (L) => `
${topoPagina('Tecnologia FIDELIS', 'Ferramentas inteligentes para facilitar o seu dia a dia', 'Conheça nossas ferramentas contábeis, trabalhistas, tributárias e empresariais. Experimente gratuitamente algumas de nossas soluções e descubra os recursos exclusivos que a FIDELIS está desenvolvendo para seus clientes.')}
    <section class="secao" id="gratuitas">
      ${cab('Ferramentas gratuitas', 'Experimente nossas ferramentas gratuitas', '')}
      <div class="cards cards-ferr2">
${FERR_PUB.map((f) => cardGratis(L, f)).join('\n')}
      </div>
      ${avisoValidacao(' Após a validação técnica, essas ferramentas poderão ser utilizadas gratuitamente, sem cadastro obrigatório. Simulações não substituem a análise profissional.')}
    </section>

    <section class="secao secao-creme" id="exclusivas">
      ${cab('Exclusividade para clientes', 'Soluções exclusivas para clientes FIDELIS', 'Ferramentas que apoiam o planejamento da sua empresa, reservadas aos clientes da FIDELIS.')}
      <div class="cards cards-ferr2">
${FERR_CLI.map((f) => cardExclusiva(f)).join('\n')}
      </div>
      <p class="info-transp info-excl"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONES.cadeado}</svg><span>Estes recursos estão sendo preparados para disponibilização aos clientes FIDELIS, na área do cliente. Ainda não estão disponíveis.</span></p>
      <p class="centro"><a class="btn btn-linha-escura" href="#beneficios">Conheça os benefícios</a></p>
    </section>

    <section class="secao chamada">
      <div class="chamada-in">
        <h2>Seja cliente FIDELIS e tenha acesso a mais soluções.</h2>
        <p>Além do acompanhamento profissional, nossos clientes poderão contar com ferramentas que facilitam a organização, o planejamento e a tomada de decisões.</p>
        <div class="chamada-botoes">
          <a class="btn btn-ouro" href="${L('servicos/')}">Conheça nossos serviços</a>
          <a class="btn btn-contador" href="${L('proposta/')}">Solicitar proposta</a>
        </div>
      </div>
    </section>

    <section class="secao secao-creme" id="beneficios">
      ${cab('Exclusividade FIDELIS', 'Mais tecnologia. Mais benefícios para nossos clientes.', 'Estamos desenvolvendo soluções contábeis, tributárias, trabalhistas e empresariais para facilitar a rotina dos nossos clientes, auxiliar no planejamento e contribuir para decisões mais seguras.')}
      <div class="categorias">
${C.ferramentasCategorias.map(([ic, t, itens]) => `        <article class="categoria">
          ${icone(ic)}
          <h3>${esc(t)}</h3>
          <ul>${itens.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
        </article>`).join('\n')}
      </div>
      <p class="nota nota-valid">Recursos planejados, sujeitos à validação técnica e disponibilização conforme os planos e serviços contratados.</p>
      <div class="cta-tec">
        <div>
          <h3>Tecnologia a serviço da contabilidade.</h3>
          <p>Conhecimento profissional e ferramentas digitais trabalhando juntos para facilitar sua rotina.</p>
        </div>
        <a class="btn btn-ouro" href="${L('proposta/')}">Quero ser cliente FIDELIS</a>
      </div>
    </section>`);

// FERRAMENTAS: uma página por ferramenta (o cálculo roda no navegador, igual ao da plataforma)
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const HOJE = new Date();
const hojeISO = `${HOJE.getFullYear()}-${String(HOJE.getMonth() + 1).padStart(2, '0')}-${String(HOJE.getDate()).padStart(2, '0')}`;
const FORMS = {
  'limite-mei': `
        <label>Ano<input id="l-ano" name="ano" type="number" min="2018" max="2100" value="${HOJE.getFullYear()}"></label>
        <label>Data de abertura do MEI (opcional)<input id="l-abertura" name="data_abertura" type="date"></label>
        <label>Faturamento no ano até agora (R$)<input id="l-valor" name="faturado_no_ano" inputmode="decimal" placeholder="Ex.: 45.000,00"></label>
        <label>Até qual mês?
          <select id="l-mes" name="mes_referencia">
${MESES.map((m, i) => `            <option value="${i + 1}"${i === HOJE.getMonth() ? ' selected' : ''}>${m}</option>`).join('\n')}
          </select>
        </label>`,
  'mei-x-me': `
        <label>Faturamento previsto para 12 meses (R$)<input id="t-fat" name="faturamento_anual" inputmode="decimal" placeholder="Ex.: 120.000,00" required></label>
        <label>Atividade principal
          <select id="t-atividade" name="atividade"><option value="servicos">Serviços</option><option value="comercio">Comércio</option><option value="industria">Indústria</option></select>
        </label>
        <label>Pró-labore mensal na ME (R$, opcional)<input name="pro_labore" inputmode="decimal" placeholder="Se vazio, um salário mínimo"></label>
        <label>Outros custos mensais da ME (R$, opcional)<input name="outros_custos_mensais" inputmode="decimal" placeholder="Ex.: contabilidade"></label>`,
  'salario-liquido': `
        <label>Salário bruto mensal (R$)<input id="t-salario" name="salario" inputmode="decimal" placeholder="Ex.: 3.500,00" required></label>
        <label>Dependentes para o IR<input name="dependentes" type="number" min="0" max="20" value="0"></label>
        <label>Outros valores tributáveis no mês (R$, opcional)<input name="outros_proventos" inputmode="decimal" placeholder="Ex.: horas extras"></label>
        <label>Outros descontos (R$, opcional)<input name="outros_descontos" inputmode="decimal" placeholder="Ex.: vale-transporte"></label>`,
  'calculadora-ferias': `
        <label>Salário mensal (R$)<input id="t-salario" name="salario" inputmode="decimal" placeholder="Ex.: 3.000,00" required></label>
        <label>Média de variáveis (R$, opcional)<input name="medias" inputmode="decimal" placeholder="Horas extras, comissões"></label>
        <label>Faltas sem justificativa no período aquisitivo<input id="t-faltas" name="faltas" type="number" min="0" max="366" value="0"></label>
        <label>Dependentes para o IR<input name="dependentes" type="number" min="0" max="20" value="0"></label>
        <label class="consent larga"><input id="t-abono" name="abono" type="checkbox"> Vender 1/3 das férias (abono pecuniário)</label>`,
  'custo-contratacao': `
        <label>Salário do empregado (R$)<input id="t-salario" name="salario" inputmode="decimal" placeholder="Ex.: 2.000,00" required></label>
        <label>Regime tributário da empresa
          <select id="t-regime" name="regime">
            <option value="mei">MEI</option>
            <option value="simples" selected>Simples Nacional (Anexos I, II, III ou V)</option>
            <option value="simples_anexo_iv">Simples Nacional (Anexo IV)</option>
            <option value="lucro_presumido_real">Lucro Presumido ou Lucro Real</option>
          </select>
        </label>
        <label>RAT/SAT (grau de risco da atividade)
          <select name="rat"><option value="0.01">1% (leve)</option><option value="0.02" selected>2% (médio)</option><option value="0.03">3% (grave)</option></select>
        </label>
        <label>Benefícios por mês (R$, opcional)<input name="beneficios" inputmode="decimal" placeholder="Vale-transporte, alimentação"></label>`,
  'calculadora-rescisao': `
        <label>Último salário (R$)<input id="t-salario" name="salario" inputmode="decimal" placeholder="Ex.: 3.000,00" required></label>
        <label>Tipo de desligamento
          <select name="tipo" id="t-tipo">
            <option value="sem_justa_causa">Dispensa sem justa causa</option>
            <option value="pedido_demissao">Pedido de demissão</option>
            <option value="acordo">Acordo entre as partes</option>
            <option value="justa_causa">Dispensa por justa causa</option>
          </select>
        </label>
        <label>Data de admissão<input id="t-admissao" name="admissao" type="date" required></label>
        <label>Último dia de trabalho<input id="t-desligamento" name="desligamento" type="date" value="${hojeISO}" required></label>
        <label>Aviso prévio
          <select name="aviso" id="t-aviso">
            <option value="indenizado" data-tipos="sem_justa_causa acordo">Indenizado (sem trabalhar)</option>
            <option value="trabalhado" data-tipos="sem_justa_causa acordo pedido_demissao">Trabalhado</option>
            <option value="nao_cumprido" data-tipos="pedido_demissao">Não cumprido pelo empregado</option>
            <option value="dispensado" data-tipos="pedido_demissao justa_causa">Dispensado / não se aplica</option>
          </select>
        </label>
        <label>Férias vencidas não tiradas
          <select name="ferias_vencidas"><option value="0">Nenhuma</option><option value="1">1 período</option><option value="2">2 períodos</option></select>
        </label>
        <label>Saldo do FGTS para a multa (R$, opcional)<input id="t-fgts" name="saldo_fgts" inputmode="decimal" placeholder="Veja no app FGTS"></label>
        <label>Dependentes para o IR<input name="dependentes" type="number" min="0" max="20" value="0"></label>`
};
const TEXTOS_FERR = {
  'limite-mei': ['Veja quanto do limite anual você já usou e a projeção até dezembro. Sem cadastro.', 'mei', 'Precisa de uma análise detalhada?', 'A FIDELIS acompanha o seu faturamento e orienta antes de chegar ao limite.'],
  'mei-x-me': ['Compare quanto custa por ano continuar MEI e quanto custaria uma microempresa no Simples Nacional. Sem cadastro.', 'mei', 'Está perto de deixar de ser MEI?', 'A FIDELIS analisa o seu caso e planeja a mudança para ME no momento certo, sem multas nem surpresas.'],
  'salario-liquido': ['Descontos de INSS e IRRF com a tabela vigente, já com a redução do Imposto de Renda de 2026. Sem cadastro.', 'trabalhista'],
  'calculadora-ferias': ['Férias com o terço constitucional, abono pecuniário e descontos. Sem cadastro.', 'trabalhista'],
  'custo-contratacao': ['Quanto um funcionário custa por mês além do salário, conforme o regime da empresa (MEI, Simples, Presumido ou Real).', 'trabalhista'],
  'calculadora-rescisao': ['Estimativa das verbas rescisórias conforme o tipo de desligamento, com aviso prévio proporcional e multa do FGTS.', 'trabalhista']
};
for (const f of C.ferramentas.filter((x) => x.situacao === 'teste')) {
  const [sub, interesse, chT, chX] = TEXTOS_FERR[f.slug];
  const cli = f.acesso === 'cliente';
  pagina(`ferramentas/${f.slug}/`, 'Ferramentas', f.nome, `${f.nome}: ${f.desc} ${cli ? 'Recurso em preparação para clientes FIDELIS.' : 'Ferramenta gratuita da FIDELIS (em validação).'}`, (L) => `
${topoPagina(cli ? 'Exclusiva para clientes · em preparação' : 'Ferramenta gratuita', f.nome, esc(cli ? sub.replace(' Sem cadastro.', '') : sub))}
    <section class="secao">${cli ? `
      <p class="info-transp info-excl"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONES.cadeado}</svg><span>Página de conferência interna. Esta ferramenta está sendo preparada como recurso exclusivo para clientes FIDELIS e não aparece na navegação do site. O acesso restrito será feito na área do cliente.</span></p>` : ''}
      <form class="form" id="form-ferr" data-ferramenta="${f.slug}" data-proposta="${L('proposta/?interesse=' + interesse)}" novalidate>${FORMS[f.slug]}
        <p class="form-erro larga" id="t-erro" role="alert"></p>
        <button class="btn btn-ouro larga" type="submit" id="t-calcular">Calcular</button>
      </form>
      <div id="t-resultado" class="resultado-ferr" hidden aria-live="polite"></div>
    </section>
${chamada(L, chT || 'Tem funcionários ou vai contratar?', chX || 'A FIDELIS cuida do departamento pessoal da sua empresa, com folha, férias e rescisões calculadas e conferidas.')}`);
  paginas[paginas.length - 1].scripts = ['calculos.js', 'ferramentas.js'];
  if (cli) paginas[paginas.length - 1].oculta = true;
}

// PROPOSTA
pagina('proposta/', 'Proposta', 'Solicitar proposta', 'Solicite uma proposta à FIDELIS – Contabilidade & Consultoria, tire dúvidas ou peça suporte. Informe seus dados e conte sua necessidade.', (L) => `
${topoPagina('Solicitar proposta', 'Como podemos ajudar você?', 'Informe seus dados e conte um pouco sobre sua necessidade. A FIDELIS analisará sua solicitação para apresentar a solução adequada.')}
    <section class="secao">
      <form class="form" id="form-orc" data-api="" novalidate>
        ${E.whatsapp ? '' : '<p class="aviso-dev larga" id="form-demo"><b>Formulário demonstrativo.</b> Enquanto a Central de Atendimento da FIDELIS não estiver ativa, nenhuma solicitação é registrada ou recebida por este site: ao enviar, você verá só uma prévia da mensagem. Nos testes, use apenas dados fictícios.</p>'}
        <label class="larga">Nome completo<input id="f-nome" name="nome" autocomplete="name" placeholder="Como podemos te chamar?"></label>
        <label>E-mail<input id="f-email" name="email" type="email" inputmode="email" autocomplete="email" placeholder="voce@exemplo.com.br"></label>
        <label>Telefone ou WhatsApp com DDD<input id="f-tel" name="telefone" type="tel" inputmode="tel" autocomplete="tel" placeholder="(61) 90000-0000"></label>
        <p class="form-dica larga">Informe pelo menos um meio de contato: e-mail ou telefone/WhatsApp.</p>
        <label>Qual é o seu perfil?
          <select id="f-perfil" name="perfil">
            <option value="">Selecione</option>
${C.formPerfis.map(([v, t]) => `            <option value="${v}">${esc(t)}</option>`).join('\n')}
          </select>
        </label>
        <label>Finalidade da solicitação
          <select id="f-finalidade" name="finalidade">
            <option value="">Selecione</option>
${C.formFinalidades.map(([v, t]) => `            <option value="${v}">${esc(t)}</option>`).join('\n')}
          </select>
        </label>
        <label>Área de interesse
          <select id="f-area" name="area">
            <option value="">Selecione</option>
${C.formAreas.filter((a) => a.ativo).map((a) => `            <option value="${a.id}">${esc(a.titulo)}</option>`).join('\n')}
          </select>
        </label>
        <label>Serviço desejado
          <select id="f-servico" name="servico" disabled>
            <option value="">Escolha antes a área de interesse</option>
          </select>
        </label>
        <label class="larga">Informações adicionais<textarea id="f-msg" name="mensagem" rows="4" placeholder="Descreva brevemente sua necessidade para que possamos orientar você."></textarea></label>
        <label class="larga consent"><input type="checkbox" id="f-ok" name="consentimento"> <span>Li e estou ciente da <a href="${L('privacidade/')}">Política de privacidade</a> e concordo que a FIDELIS use estes dados para responder à minha solicitação.</span></label>
        <p class="aviso-dev larga" id="form-interesse" hidden><b>Registro de interesse, não é contratação.</b> O Aplicativo FIDELIS MEI está em desenvolvimento. Este pedido só informa a FIDELIS do seu interesse; não há envio automático de avisos.</p>
        <p class="form-erro larga" id="form-erro" role="alert"></p>
        <button class="btn btn-ouro larga" id="form-enviar" type="submit">Solicitar proposta</button>
        <div class="previa larga" id="form-previa" hidden></div>
      </form>
    </section>`);

// ÁREA DO CLIENTE (04/12/2026). Sem login fictício: quando a área autenticada existir, o acesso vem primeiro e os benefícios ficam como complemento.
pagina('area-do-cliente/', 'Área do cliente', 'Área do cliente', 'Portal do Cliente FIDELIS: documentos e contratos, obrigações, atendimento, ferramentas exclusivas, serviços contratados e aplicativo FIDELIS MEI. Em desenvolvimento.', (L) => `
${topoPagina('Área do cliente', 'Portal do Cliente FIDELIS', 'Seu relacionamento com a FIDELIS em um único lugar. Acompanhe seus serviços, organize documentos, consulte suas obrigações e tenha acesso às ferramentas disponíveis no seu plano.')}
    <section class="secao secao-portal">
      <p class="aviso-dev">${selo('dev')} O Portal do Cliente ainda não está disponível. O acesso será liberado aos clientes com login seguro; os recursos abaixo estão em desenvolvimento.</p>
      <ul class="valores portal">
${C.portalBeneficios.map(([ic, t, d]) => `        <li><svg viewBox="0 0 24 24" aria-hidden="true">${ICONES[ic]}</svg><div><b>${esc(t)}</b><span>${esc(d)}</span></div></li>`).join('\n')}
      </ul>
      <p class="centro"><a class="btn btn-linha-escura" href="${L('contato/')}">Falar com a FIDELIS</a></p>
    </section>`);

// CONTATO
pagina('contato/', 'Contato', 'Central de Atendimento', `Central de Atendimento da FIDELIS – Contabilidade & Consultoria, em ${E.cidade} e online: solicite uma proposta, tire dúvidas, acesse a área do cliente ou peça suporte às ferramentas.`, (L) => `
${topoPagina('Central de atendimento', 'Fale com a FIDELIS', 'Estamos à disposição para esclarecer suas dúvidas, conhecer suas necessidades e apresentar soluções contábeis para você e sua empresa.')}
    <section class="secao" id="atendimento">
      ${cab('Atendimento', 'Como podemos atender você?', 'Escolha a opção mais adequada à sua necessidade.')}
      <div class="atendimento">
${C.atendimentoOpcoes.map(([ic, t, d, botao, href, sit], i) => `        <article class="card card-atd">
          ${icone(ic)}
          <div class="atd-txt">
            ${sit ? `<span class="tag-acesso tag-sit">${esc(sit)}</span>` : ''}<h3>${esc(t)}</h3>
            <p>${esc(d)}</p>
            <span class="atd-rodape"><a class="btn ${i === 0 ? 'btn-ouro' : 'btn-linha-escura'} btn-peq" href="${L(href)}">${esc(botao)}</a></span>
          </div>
        </article>`).join('\n')}
      </div>
      ${E.whatsapp ? '' : '<p class="nota nota-valid">Situação atual: os pedidos ainda não são registrados pelo site. Os formulários montam uma prévia da mensagem, e o envio será ativado com o WhatsApp oficial e, depois, com a Central de Atendimento da FIDELIS.</p>'}
    </section>

    <section class="secao secao-creme secao-canais" id="canais">
      <h2 class="canais-tit">Nossos canais de atendimento</h2>
      <ul class="canais">
        <li><svg viewBox="0 0 24 24" aria-hidden="true">${ICONES.local}</svg>${esc(E.cidade)}</li>
        <li><svg viewBox="0 0 24 24" aria-hidden="true">${ICONES.online}</svg>Atendimento online</li>
${E.email ? `        <li><svg viewBox="0 0 24 24" aria-hidden="true">${ICONES.email}</svg><a href="mailto:${esc(E.email)}">${esc(E.email)}</a></li>\n` : ''}${E.whatsapp ? `        <li><svg viewBox="0 0 24 24" aria-hidden="true">${ICONES.chat}</svg><a class="js-whats" href="${zap('Olá! Vim pelo site da FIDELIS.')}">WhatsApp ${esc(E.telefone || '')}</a></li>\n` : ''}${E.telefone && !E.whatsapp ? `        <li><svg viewBox="0 0 24 24" aria-hidden="true">${ICONES.chat}</svg><a href="tel:+${esc(E.telefone.replace(/\D/g, ''))}">${esc(E.telefone)}</a></li>\n` : ''}${E.horario ? `        <li><svg viewBox="0 0 24 24" aria-hidden="true">${ICONES.relogio}</svg>${esc(E.horario)}</li>\n` : ''}      </ul>${E.endereco ? `
      <p class="centro acoes-mapa"><a class="btn btn-marinho btn-peq" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(E.endereco)}">Como chegar</a> <a class="btn btn-linha-escura btn-peq" target="_blank" rel="noopener" href="https://waze.com/ul?q=${encodeURIComponent(E.endereco)}&navigate=yes">Abrir no Waze</a></p>` : ''}
    </section>`);

// PRIVACIDADE e TERMOS (minutas)
const minuta = (caminho, area, titulo, desc, topicos) => pagina(caminho, area, titulo, desc, (L) => `
${topoPagina('Documento legal', titulo, '')}
    <section class="secao">
      <p class="aviso-dev"><span class="selo selo-futuro">Minuta</span> Este documento está em elaboração e será publicado após a revisão do responsável técnico.</p>
      <h2>O que este documento vai tratar</h2>
      <ul class="checklist">
${topicos.map((t) => `        <li>${esc(t)}</li>`).join('\n')}
      </ul>
    </section>`);
minuta('privacidade/', 'Privacidade', 'Política de privacidade', 'Política de privacidade da FIDELIS – Contabilidade & Consultoria, conforme a Lei Geral de Proteção de Dados (LGPD). Em elaboração.', [
  'Quem é o controlador dos dados e como falar com o encarregado.', 'Quais dados coletamos e para qual finalidade.', 'Bases legais de cada tratamento (sem consentimento genérico).',
  'Com quem os dados podem ser compartilhados.', 'Por quanto tempo os dados são guardados.', 'Direitos do titular e como exercê-los.', 'Segurança e sigilo profissional contábil.', 'Uso de cookies.']);
minuta('termos/', 'Termos', 'Termos de uso', 'Termos de uso do site, das ferramentas gratuitas e do aplicativo FIDELIS MEI. Em elaboração.', [
  'Uso do site e das ferramentas gratuitas.', 'Natureza das simulações (não substituem análise profissional).', 'Regras de uso do aplicativo FIDELIS MEI e dos planos.',
  'Responsabilidades das partes.', 'Cancelamento, exportação e retenção de dados.', 'Propriedade intelectual e marca FIDELIS.']);

/* ---------- gravar ---------- */
for (const pg of paginas) {
  const destino = join(RAIZ, pg.caminho, 'index.html');
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, moldura(pg, pg.corpo));
}
writeFileSync(join(RAIZ, 'dados.js'), `/* Gerado por scripts/gerar-site.mjs — não editar à mão */\nwindow.FIDELIS = ${JSON.stringify({ whatsapp: E.whatsapp, paginas: paginas.map((p) => ({ caminho: p.caminho, titulo: p.titulo, area: p.area })), necessidades: C.necessidades, grupos: C.gruposServicos.filter((g) => !g.pagina).map((g) => ({ id: g.id, titulo: g.titulo, itens: g.itens.filter(([, s]) => s !== 'inativo').length })), menu: C.menu, redirecionamentos: C.redirecionamentos, formulario: { perfis: C.formPerfis, finalidades: C.formFinalidades, areas: C.formAreas.filter((a) => a.ativo).map((a) => ({ ...a, servicos: a.servicos.filter((x) => !x[2] || x[2].ativo !== false) })) } }, null, 2)};\n`);
// Endereços antigos → página estática que redireciona (o GitHub Pages não faz 301), com canônica e link de reserva
for (const r of C.redirecionamentos) {
  const volta = '../'.repeat(r.de.split('/').filter(Boolean).length);
  const alvo = volta + r.para;
  const destino = join(RAIZ, r.de, 'index.html');
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Página movida | ${esc(E.nomeCompleto)}</title>
  <meta name="robots" content="noindex">
  <link rel="canonical" href="${C.urlBase}${r.para.split('#')[0]}">
  <meta http-equiv="refresh" content="0; url=${alvo}">
  <script>(function () { var a = ${JSON.stringify(r.ancoras || {})}, h = location.hash.slice(1), u = '${alvo}'; if (h && a[h]) u = u.split('#')[0] + '#' + a[h]; else if (h && u.indexOf('#') < 0) u += '#' + h; location.replace(u); })();</script>
  <style>body{font-family:system-ui,sans-serif;background:#081d30;color:#f8f5ef;display:grid;place-items:center;min-height:100vh;margin:0;text-align:center;padding:16px}a{color:#d4af75}</style>
</head>
<body>
  <p>${r.aviso ? esc(r.aviso) : 'Esta página agora faz parte do <b>FIDELIS MEI</b>.'}<br><a href="${alvo}">Clique aqui se não for direcionado automaticamente.</a></p>
</body>
</html>
`);
}
writeFileSync(join(RAIZ, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paginas.filter((p) => !p.oculta).map((p) => `  <url><loc>${C.urlBase}${p.caminho}</loc></url>`).join('\n')}\n</urlset>\n`);
// Protótipo: bloqueia indexação. Na versão final trocar por "Allow: /" + Sitemap, e manter Disallow nas áreas privadas.
writeFileSync(join(RAIZ, 'robots.txt'), `# Protótipo — não indexar\nUser-agent: *\nDisallow: /\n`);
// App instalável (PWA): manifesto + service worker "rede primeiro".
// O VERSION muda a cada geração → quem tem o app instalado recebe a versão nova sozinho.
writeFileSync(join(RAIZ, 'manifest.webmanifest'), JSON.stringify({
  name: E.nomeCompleto, short_name: 'FIDELIS', description: 'Contabilidade e consultoria: MEI, empresas, Imposto de Renda e área trabalhista.',
  lang: 'pt-BR', start_url: './?origem=app', scope: './', display: 'standalone',
  background_color: '#081d30', theme_color: '#081d30',
  icons: [
    { src: 'assets/icone-192.png', sizes: '192x192', type: 'image/png' },
    { src: 'assets/icone-512.png', sizes: '512x512', type: 'image/png' },
    { src: 'assets/icone-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
  ]
}, null, 2));
writeFileSync(join(RAIZ, 'sw.js'), `/* Gerado por scripts/gerar-site.mjs — não editar à mão.
 * Rede primeiro, sem cache HTTP: com internet sempre mostra a versão mais nova (inclusive no app instalado);
 * sem internet usa a última cópia. Só guarda arquivos públicos do site (nenhum dado de cliente). */
const VERSION = '${CARIMBO}';
const CACHE = 'fidelis-' + VERSION;
const CORE = ['./', './estilo.css', './app.js', './dados.js', './manifest.webmanifest', './assets/simbolo-dourado.png', './assets/simbolo-dourado-160.png', './assets/icone-192.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('fidelis-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const escopo = new URL('./', self.location).href;
  if (url.href.startsWith(escopo)) {
    e.respondWith(
      fetch(req, { cache: 'no-store' })
        .then((res) => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then((k) => k.put(req, c)); } return res; })
        .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || (req.mode === 'navigate' ? caches.match('./') : undefined)))
    );
  } else if (url.hostname.endsWith('fonts.googleapis.com') || url.hostname.endsWith('fonts.gstatic.com')) {
    e.respondWith(caches.match(req).then((r) => r || fetch(req).then((res) => { const c = res.clone(); caches.open(CACHE).then((k) => k.put(req, c)); return res; })));
  }
});
`);
console.log(`${paginas.length} páginas geradas (v${VERSAO}): ${paginas.map((p) => '/' + p.caminho).join('  ')}`);
