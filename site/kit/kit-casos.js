/* Testes automáticos do site FIDELIS (rodam antes dos testes gerais do kit).
 * Testes que olham outras páginas buscam o HTML com fetch() e leem com DOMParser (não saem da página atual). */
(function () {
  const D = () => window.FIDELIS || { paginas: [], necessidades: [], grupos: [], menu: [] };
  // raiz do site a partir do link do logo (funciona local e no GitHub Pages)
  const raiz = () => new URL(document.querySelector('.marca').getAttribute('href'), location.href).href;
  const buscar = async (caminho) => {
    const r = await fetch(new URL(caminho, raiz()).href, { cache: 'no-store' });
    return { ok: r.ok, status: r.status, doc: new DOMParser().parseFromString(await r.text(), 'text/html') };
  };
  // ?interesse=<id> precisa ser uma área ou um serviço do cadastro único do formulário
  const assuntoExiste = (v) => !!(D().formulario && D().formulario.areas.some((a) => a.id === v || a.servicos.some((x) => x[0] === v)));
  const semAbrir = () => { const o = window.open, abertos = []; window.open = (u) => { abertos.push(String(u)); return null; }; return { abertos, voltar() { window.open = o; } }; };
  // carrega o cálculo das ferramentas mesmo fora das páginas delas
  const calc = () => window.FidelisCalc ? Promise.resolve(window.FidelisCalc) : new Promise((ok, falha) => {
    const s = document.createElement('script'); s.src = new URL('calculos.js', raiz()).href;
    s.onload = () => ok(window.FidelisCalc); s.onerror = () => falha(new Error('Não consegui carregar calculos.js')); document.head.appendChild(s);
  });
  const FERR = ['limite-mei', 'salario-liquido', 'calculadora-ferias', 'calculadora-rescisao', 'custo-contratacao', 'mei-x-me'];
  // exemplo de preenchimento por ferramenta (para o teste com cliques na própria página)
  const EXEMPLO = {
    'limite-mei': { '#l-valor': '45.000,00' },
    'salario-liquido': { '#t-salario': '8.000,00' },
    'calculadora-ferias': { '#t-salario': '3.000,00' },
    'custo-contratacao': { '#t-salario': '2.000,00' },
    'mei-x-me': { '#t-fat': '120.000,00' },
    'calculadora-rescisao': { '#t-salario': '3.000,00', '#t-admissao': '2024-03-10', '#t-desligamento': '2026-11-20', '#t-fgts': '5000' }
  };

  window.KIT_CASOS = [
    { modulo: 'Páginas', nome: 'Todas as páginas do site abrem', async fn(h) {
      const ps = D().paginas;
      h.ok(ps.length >= 15, `Esperava 15 páginas ou mais (achei ${ps.length})`);
      for (const p of ps) { h.passo('Abrindo /' + p.caminho); const r = await buscar(p.caminho); h.ok(r.ok, `Esperava /${p.caminho} abrindo (status ${r.status})`); } } },

    { modulo: 'Topo / menu', nome: 'Menu tem os itens definidos e todos funcionam', async fn(h) {
      const links = [...document.querySelectorAll('#menu a')];
      for (const m of D().menu) h.ok(links.some((a) => a.textContent.trim() === m.rotulo), `Esperava "${m.rotulo}" no menu`);
      h.ok(links.some((a) => /WhatsApp/.test(a.textContent)), 'Esperava o botão do WhatsApp no topo'); } },

    { modulo: 'Início', nome: 'Abertura com título, descrição e 2 botões', async fn(h) {
      const r = await buscar('');
      h.ok(/Segurança para o seu negócio/.test(r.doc.querySelector('.hero h1')?.textContent || ''), 'Esperava o título do prompt');
      const botoes = [...r.doc.querySelectorAll('.hero .hero-acoes a')].map((a) => a.textContent.trim());
      ['Conheça nossos serviços', 'Solicitar proposta'].forEach((b) => h.ok(botoes.includes(b), `Esperava o botão "${b}"`));
      h.ok(!botoes.includes('Conheça o FIDELIS MEI'), 'O botão do FIDELIS MEI saiu da abertura (sugestão #002)'); } },

    { modulo: 'Atendimento', nome: 'Bloco final igual nas páginas (botões e selos)', async fn(h) {
      for (const cam of ['', 'sobre/', 'servicos/', 'fidelis-mei/']) {
        const r = await buscar(cam);
        const b = [...r.doc.querySelectorAll('.chamada-botoes a')].map((a) => a.textContent.trim()).join(' | ');
        h.ok(b === 'Solicitar proposta | Fale com um contador', `Esperava os 2 botões de atendimento em /${cam} (achei "${b}")`);
        h.ok(r.doc.querySelectorAll('.chamada-selos span').length === 3, `Esperava os 3 selos de atendimento em /${cam}`);
      } } },

    { modulo: 'Início', nome: 'Destinos dos antigos atalhos continuam acessíveis', async fn(h) {
      const r = await buscar('');
      h.ok(!r.doc.querySelector('.necessidades, #necessidades'), 'A seção "Do que você precisa?" não deve mais aparecer');
      const sec = [...r.doc.querySelectorAll('#conteudo > section')].map((x) => x.id || x.className);
      h.ok(sec[1] === 'servicos', `"Nossos serviços" deveria vir logo após a apresentação (veio ${sec[1]})`);
      const caminhos = [...r.doc.querySelectorAll('body a[href]')].map((a) => new URL(a.getAttribute('href'), raiz()).pathname);
      for (const n of D().necessidades) {
        const [cam, ancora] = n.href.split('#');
        const alvo = await buscar(cam);
        h.ok(alvo.ok, `Esperava a página de "${n.rotulo}"`);
        if (ancora) h.ok(!!alvo.doc.getElementById(ancora), `Esperava a seção #${ancora} em /${cam}`);
        h.ok(caminhos.includes(new URL(cam, raiz()).pathname), `"${n.rotulo}" (/${cam}) não tem mais caminho a partir da página inicial`);
      } } },

    { modulo: 'Serviços', nome: 'Cada área de serviço tem sua página e lista', async fn(h) {
      for (const g of D().grupos) {
        const r = await buscar(`servicos/${g.id}/`);
        const n = r.doc.querySelectorAll('.lista-servicos li').length;
        h.ok(r.ok && n === g.itens, `Esperava ${g.itens} serviços em /servicos/${g.id}/ (achei ${n})`);
      } } },

    { modulo: 'Dados', nome: 'Nenhum dado de contato ou empresa inventado', async fn(h) {
      // padrões de dados que só podem aparecer quando o proprietário fornecer (scripts/conteudo.mjs)
      const proibidos = [[/\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}/, 'CNPJ'], [/\(\d{2}\)\s?\d{4,5}-\d{4}/, 'telefone'], [/[\w.-]+@[\w-]+\.(com|br)/i, 'e-mail'], [/R\$\s?\d/, 'preço'], [/\bCRC[-\s/]?[A-Z]{2}\s?\d/, 'CRC'], [/depoimento/i, 'depoimento']];
      for (const p of D().paginas) {
        const r = await buscar(p.caminho);
        r.doc.querySelectorAll('script, input, textarea, [placeholder]').forEach((el) => el.remove());
        const txt = r.doc.body.textContent;
        for (const [re, nome] of proibidos) h.ok(!re.test(txt), `Achei ${nome} em /${p.caminho}: ${(txt.match(re) || [''])[0]}`);
      } } },

    { modulo: 'FIDELIS MEI', nome: 'App aparece como "em desenvolvimento" e sem preço', async fn(h) {
      const r = await buscar('fidelis-mei/');
      const t = r.doc.body.textContent;
      h.ok(/Em desenvolvimento/i.test(t), 'Esperava o aviso de em desenvolvimento');
      h.ok(/sem cobrança adicional/i.test(t), 'Esperava a frase do benefício do plano');
      h.ok(!/gratuito para sempre/i.test(t), 'Não pode usar "gratuito para sempre"'); } },

    { modulo: 'FIDELIS MEI', nome: 'Links oficiais abrem em nova aba e são do governo', async fn(h) {
      const r = await buscar('fidelis-mei/');
      const links = [...r.doc.querySelectorAll('#servicos-oficiais .links-oficiais a')];
      h.ok(links.length >= 5, 'Esperava pelo menos 5 links oficiais');
      links.forEach((a) => h.ok(/\.gov\.br\//.test(a.href) && a.target === '_blank', `Link fora do padrão: ${a.href}`));
      h.ok(/não solicita nem armazena sua senha gov\.br/.test(r.doc.body.textContent), 'Esperava o aviso de segurança da senha gov.br'); } },

    { modulo: 'FIDELIS MEI', nome: 'Central do MEI: 1 título, 8 seções e atalhos que funcionam', async fn(h) {
      const r = await buscar('fidelis-mei/');
      h.ok(r.doc.querySelectorAll('h1').length === 1, 'Esperava um único H1');
      for (const id of ['abertura', 'servicos', 'aplicativo', 'planos', 'obrigacoes', 'ferramentas', 'servicos-oficiais', 'perguntas-frequentes']) h.ok(!!r.doc.getElementById(id), `Esperava a seção #${id}`);
      [...r.doc.querySelectorAll('#conteudo a[href^="#"]')].forEach((a) => h.ok(!!r.doc.getElementById(a.getAttribute('href').slice(1)), `Atalho sem destino: ${a.getAttribute('href')}`));
      h.ok(!D().menu.some((m) => /Espaço MEI|Conteúdos/.test(m.rotulo)), 'O menu não deve ter "Espaço MEI" nem "Conteúdos"');
      const prop = await buscar('proposta/');
      for (const a of r.doc.querySelectorAll('#conteudo a[href*="proposta/?interesse="]')) {
        const v = a.getAttribute('href').split('interesse=')[1];
        h.ok(assuntoExiste(v), `Assunto "${v}" não existe no cadastro do formulário`);
      }
      for (const a of r.doc.querySelectorAll('#conteudo a[href*="ferramentas/"]')) {
        const alvo = await buscar('ferramentas/' + a.getAttribute('href').split('ferramentas/')[1]);
        h.ok(alvo.ok, `Ferramenta não abre: ${a.getAttribute('href')}`);
      } } },

    { modulo: 'FIDELIS MEI', nome: 'Endereços antigos redirecionam para a página nova', async fn(h) {
      for (const rd of D().redirecionamentos) {
        const r = await buscar(rd.de);
        const ref = r.doc.querySelector('meta[http-equiv="refresh"]')?.getAttribute('content') || '';
        h.ok(r.ok && ref.includes(rd.para.split('#')[0]), `/${rd.de} deveria redirecionar para /${rd.para} (achei "${ref}")`);
        h.ok((r.doc.querySelector('link[rel="canonical"]')?.getAttribute('href') || '').endsWith(rd.para.split('#')[0]), `/${rd.de} sem canônica para /${rd.para}`);
        h.ok(!!r.doc.querySelector('body a[href]'), `/${rd.de} sem link de reserva`);
      } } },

    { modulo: 'Ferramentas', nome: 'Cálculos batem com os casos conferidos à mão', async fn(h) {
      const C = await calc();
      const v = (slug, d) => C.calcular(slug, d);
      const sal = v('salario-liquido', { salario: '8.000,00' });
      h.ok(sal.liquido === '6040.64', `Salário líquido de R$ 8.000: esperava 6040.64 (deu ${sal.liquido})`);
      h.ok(v('salario-liquido', { salario: '5000' }).linhas.find((l) => l.descricao === 'IRRF').valor === '0.00', 'Até R$ 5.000 o IRRF deve ser zero (redução de 2026)');
      h.ok(v('salario-liquido', { salario: '1621' }).linhas.find((l) => l.descricao === 'INSS').valor === '121.58', 'INSS no salário mínimo: esperava 121.58');
      const fer = v('calculadora-ferias', { salario: '3000' });
      h.ok(fer.liquido === '3631.40', `Férias de R$ 3.000: esperava 3631.40 (deu ${fer.liquido})`);
      h.ok(v('calculadora-ferias', { salario: '3000', abono: true }).extras.dias_abono === 10, 'Abono pecuniário: esperava 10 dias vendidos');
      h.ok(v('calculadora-ferias', { salario: '3000', faltas: 10 }).linhas[0].descricao === 'Férias (24 dias)', 'Com 10 faltas: esperava 24 dias de férias');
      const cus = v('custo-contratacao', { salario: '2000', regime: 'lucro_presumido_real', rat: '0.02' });
      h.ok(cus.liquido === '3244.12', `Custo no Lucro Presumido: esperava 3244.12 (deu ${cus.liquido})`);
      h.ok(v('custo-contratacao', { salario: '3000', regime: 'mei' }).extras.avisos.length === 1, 'MEI com salário acima do mínimo: esperava o aviso do piso');
      const res = v('calculadora-rescisao', { salario: '3000', admissao: '2024-03-10', desligamento: '2026-11-20', tipo: 'sem_justa_causa', aviso: 'indenizado', saldo_fgts: '5000' });
      h.ok(res.liquido === '11529.04' && res.extras.multa_fgts === '2275.20', `Rescisão sem justa causa: esperava 11529.04 e multa 2275.20 (deu ${res.liquido} e ${res.extras.multa_fgts})`);
      const ped = v('calculadora-rescisao', { salario: '3000', admissao: '2024-03-10', desligamento: '2026-11-20', tipo: 'pedido_demissao', aviso: 'nao_cumprido' });
      h.ok(ped.liquido === '4037.79', `Pedido de demissão sem cumprir aviso: esperava 4037.79 (deu ${ped.liquido})`);
      let erro = '';
      try { v('calculadora-rescisao', { salario: '3000', admissao: '2024-03-10', desligamento: '2026-11-20', tipo: 'justa_causa', aviso: 'indenizado' }); } catch (e) { erro = e.message; }
      h.ok(/não se aplica/.test(erro), 'Justa causa com aviso indenizado deve ser recusada');
      const lim = v('limite-mei', { ano: 2026, faturado_no_ano: '45.000,00', mes_referencia: 6 });
      h.ok(lim.situacao.percentual === '55.56' && lim.projecao.projetado_ano === '90000.00', `Limite do MEI: esperava 55,56% e projeção 90.000 (deu ${lim.situacao.percentual}% e ${lim.projecao.projetado_ano})`);
      const mx = v('mei-x-me', { faturamento_anual: '120.000,00', atividade: 'comercio' });
      h.ok(mx.mei.anual === '984.60' && mx.me.simples_anual === '4800.00' && mx.diferenca_anual === '5955.12', `MEI x ME (comércio, 120 mil): esperava 984.60 / 4800.00 / 5955.12 (deu ${mx.mei.anual} / ${mx.me.simples_anual} / ${mx.diferenca_anual})`);
      h.ok(v('mei-x-me', { faturamento_anual: '300000', atividade: 'servicos' }).me.aliquota_efetiva === '8.08', 'Serviços com 300 mil: alíquota efetiva de 8,08% (2ª faixa do Anexo III)');
      h.ok(sal.parametros_pendentes.length > 0, 'As tabelas devem aparecer como pendentes de revisão no protótipo'); } },

    { modulo: 'Ferramentas', nome: 'Formulário calcula e mostra o resultado na tela', async fn(h) {
      const form = document.getElementById('form-ferr');
      if (!form) { h.passo('Abra uma das ferramentas (ex.: /ferramentas/salario-liquido/) para testar com cliques (este caso só roda lá)'); return; }
      const slug = form.dataset.ferramenta, out = document.getElementById('t-resultado');
      form.reset(); out.hidden = true;
      if (slug === 'calculadora-rescisao') { document.getElementById('t-desligamento').value = ''; }
      await h.clicar('#t-calcular', 'Calcular');
      h.ok(h.texto('#t-erro').length > 0 && out.hidden, 'Com o formulário vazio deveria aparecer um aviso e nenhum resultado');
      form.reset();
      for (const [sel, val] of Object.entries(EXEMPLO[slug])) {
        const el = document.querySelector(sel);
        if (el.type === 'date') { el.value = val; el.dispatchEvent(new Event('input', { bubbles: true })); } else await h.digitar(sel, val);
      }
      await h.clicar('#t-calcular', 'Calcular');
      h.ok(!out.hidden && !h.texto('#t-erro'), `Esperava o resultado na tela (erro: ${h.texto('#t-erro') || 'nenhum'})`);
      const esperado = { 'limite-mei': '55.56', 'salario-liquido': '6040.64', 'calculadora-ferias': '3631.40', 'custo-contratacao': '2580.00', 'calculadora-rescisao': '11529.04', 'mei-x-me': '8307.12' }[slug];
      h.ok(out.dataset.liquido === esperado, `Esperava ${esperado} no resultado (deu ${out.dataset.liquido})`);
      h.ok(/Premissas/.test(out.textContent) && /Data de referência/.test(out.textContent), 'O resultado deve mostrar premissas e data de referência'); } },

    { modulo: 'Ferramentas', nome: 'Só as gratuitas têm link; as exclusivas ficam fora da navegação', async fn(h) {
      const EXCL = ['calculadora-ferias', 'calculadora-rescisao', 'custo-contratacao', 'mei-x-me'];
      for (const cam of ['', 'ferramentas/', 'fidelis-mei/', 'servicos/', 'servicos/trabalhista/', 'servicos/empresas/']) {
        const r = await buscar(cam);
        const links = [...r.doc.querySelectorAll('body a[href*="ferramentas/"]')].map((a) => a.getAttribute('href'));
        h.ok(!links.some((u) => EXCL.some((e) => u.includes(e + '/'))), `/${cam} ainda tem link para ferramenta exclusiva`);
      }
      const f = await buscar('ferramentas/');
      h.ok(f.doc.querySelectorAll('#gratuitas a.card-gratis').length === 2, 'Esperava 2 ferramentas gratuitas');
      h.ok(f.doc.querySelectorAll('#exclusivas .card-excl').length === 4 && !f.doc.querySelector('#exclusivas .card-excl a'), 'Esperava 4 exclusivas, sem link');
      h.ok(!!f.doc.getElementById('beneficios') && f.doc.querySelectorAll('#beneficios .categoria').length === 4, 'Esperava as 4 categorias de Exclusividade FIDELIS');
      const ini = await buscar('');
      h.ok(ini.doc.querySelectorAll('#ferramentas a.card-gratis').length === 2, 'O início deve mostrar só as 2 ferramentas gratuitas');
      const mapa = await (await fetch(new URL('sitemap.xml', raiz()))).text();
      h.ok(!EXCL.some((e) => mapa.includes('ferramentas/' + e + '/')), 'As páginas exclusivas não devem estar no sitemap'); } },

    { modulo: 'Atendimento', nome: 'Central de Atendimento: 4 opções que levam a destinos existentes', async fn(h) {
      const r = await buscar('contato/');
      const cards = [...r.doc.querySelectorAll('.card-atd')];
      h.ok(cards.length === 4, `Esperava 4 cartões de atendimento (achei ${cards.length})`);
      const prop = await buscar('proposta/');
      for (const c of cards) {
        const href = c.querySelector('a.btn').getAttribute('href');
        const alvo = await buscar(href.replace(/^(\.\.\/)+/, '').split('?')[0]);
        h.ok(alvo.ok, `Destino não abre: ${href}`);
        const v = href.split('interesse=')[1];
        if (v) h.ok(assuntoExiste(v), `Assunto "${v}" não existe no cadastro do formulário`);
      }
      h.ok(/Atendimento online/.test(r.doc.querySelector('#canais').textContent), 'Esperava "Atendimento online" nos canais'); } },

    { modulo: 'Rodapé', nome: 'Rodapé igual em todas as páginas, com 4 colunas', async fn(h) {
      for (const cam of ['', 'sobre/', 'contato/', 'ferramentas/', 'fidelis-mei/']) {
        const r = await buscar(cam), rod = r.doc.querySelector('.rodape');
        const tits = [...rod.querySelectorAll('.rod-col h2')].map((x) => x.textContent.trim()).join(' | ');
        h.ok(tits === 'Nossos serviços | Atendimento | Institucional', `/${cam}: colunas do rodapé fora do padrão (${tits})`);
        h.ok(!/Instalar o app/.test(rod.textContent), `/${cam}: ainda diz "Instalar o app"`);
        h.ok(/Adicionar o site FIDELIS à tela inicial/.test(rod.textContent), `/${cam}: falta "Adicionar o site FIDELIS à tela inicial"`);
        if (!D().whatsapp) h.ok(!rod.querySelector('a[href*="wa.me"], a[href^="mailto:"]'), `/${cam}: rodapé mostra contato não cadastrado`);
      } } },

    { modulo: 'Proposta', nome: 'Formulário avisa o que falta', async fn(h) {
      if (!document.getElementById('form-orc')) { h.passo('Abra /proposta/ para testar o formulário com cliques (este caso só roda lá)'); return; }
      const t = semAbrir();
      try {
        document.getElementById('form-orc').reset(); await h.esperar(50);
        await h.clicar('#form-enviar', 'Enviar');
        const msg = h.texto('#form-erro');
        h.ok(/nome/.test(msg) && /meio de contato/.test(msg) && /área/.test(msg) && /privacidade/.test(msg), `Esperava aviso de nome, contato, área e privacidade (veio: ${msg})`);
        h.ok(!t.abertos.length && document.getElementById('form-previa').hidden, 'Não deveria abrir nem montar nada com o formulário vazio');
      } finally { t.voltar(); document.getElementById('form-orc').reset(); document.getElementById('form-erro').textContent = ''; } } },

    { modulo: 'Proposta', nome: 'Área muda os serviços sem apagar o resto', async fn(h) {
      if (!document.getElementById('form-orc')) return;
      const f = document.getElementById('form-orc'), area = document.getElementById('f-area'), serv = document.getElementById('f-servico');
      f.reset(); await h.esperar(50);
      await h.digitar('#f-nome', 'Maria Teste');
      for (const a of D().formulario.areas) {
        area.value = a.id; area.dispatchEvent(new Event('change'));
        const ops = [...serv.options].map((o) => o.value).filter(Boolean);
        h.ok(ops.length === a.servicos.length && ops.every((v, i) => v === a.servicos[i][0]), `Serviços errados na área ${a.titulo}`);
        h.ok(/orientação|não sei/i.test(serv.options[serv.options.length - 1].text) || a.id === 'outros', `A área ${a.titulo} deveria terminar com uma opção de orientação`);
      }
      h.ok(document.getElementById('f-nome').value === 'Maria Teste', 'Trocar a área apagou o nome digitado');
      f.reset(); } },

    { modulo: 'Proposta', nome: 'Formulário completo monta só a prévia (nada é enviado)', async fn(h) {
      if (!document.getElementById('form-orc')) return;
      const t = semAbrir();
      try {
        const f = document.getElementById('form-orc'); f.reset(); await h.esperar(50);
        await h.digitar('#f-nome', 'Maria Teste');
        await h.digitar('#f-email', 'maria@exemplo.com.br');
        for (const [id, v] of [['f-finalidade', 'proposta'], ['f-area', 'mei']]) { const el = document.getElementById(id); el.value = v; el.dispatchEvent(new Event('change')); }
        const serv = document.getElementById('f-servico'); serv.value = 'mei-declaracao'; serv.dispatchEvent(new Event('change'));
        document.getElementById('f-ok').checked = true;
        h.ok(h.texto('#form-enviar') === 'Solicitar proposta', 'O botão deveria dizer "Solicitar proposta"');
        await h.clicar('#form-enviar', 'Solicitar proposta');
        const prev = document.getElementById('form-previa');
        const texto = D().whatsapp ? decodeURIComponent(t.abertos[0] || '') : prev.textContent;
        h.ok(texto.includes('Maria Teste') && texto.includes('maria@exemplo.com.br') && texto.includes('Declaração anual DASN-SIMEI'), 'Esperava nome, e-mail e serviço no pedido');
        if (!D().whatsapp) h.ok(/não foi registrada nem enviada/.test(prev.textContent) && !/protocolo/i.test(h.texto('#form-erro')), 'A prévia deve dizer que nada foi enviado, sem protocolo');
      } finally { t.voltar(); document.getElementById('form-orc').reset(); document.getElementById('form-previa').hidden = true; document.getElementById('form-erro').textContent = ''; } } }
  ];
})();
