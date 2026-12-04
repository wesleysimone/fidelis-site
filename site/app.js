/* FIDELIS — comportamento do site (sem dependências). Dados em dados.js (gerado a partir de scripts/conteudo.mjs). */
(function () {
  'use strict';
  const D = window.FIDELIS || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const registrar = (msg) => { if (window.Kit && Kit.registrar) Kit.registrar('acao', msg); };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // WhatsApp (só existe quando houver número oficial). Abre no toque.
  $$('.js-whats').forEach((a) => {
    a.target = '_blank'; a.rel = 'noopener';
    a.addEventListener('click', () => registrar('Clicou no WhatsApp'));
  });

  // Menu do celular/tablet
  const menuBtn = $('#menu-btn'), menu = $('#menu');
  if (menuBtn && menu) {
    const fechar = () => { menu.classList.remove('aberto'); menuBtn.setAttribute('aria-expanded', 'false'); };
    menuBtn.addEventListener('click', () => {
      const abrir = !menu.classList.contains('aberto');
      menu.classList.toggle('aberto', abrir);
      menuBtn.setAttribute('aria-expanded', String(abrir));
    });
    $$('a', menu).forEach((a) => a.addEventListener('click', fechar));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fechar(); });
  }

  // Dúvidas
  // perguntas frequentes: só uma aberta por vez (o atributo name já faz isso nos navegadores novos; aqui garante nos antigos)
  $$('.faq details').forEach((d) => d.addEventListener('toggle', () => {
    if (!d.open) return;
    $$('.faq details[open]').forEach((o) => { if (o !== d) o.open = false; });
    registrar('Abriu dúvida: ' + $('summary', d).textContent);
  }));

  // Formulário de solicitação (proposta, dúvida, suporte, interesse). Áreas e serviços vêm do cadastro único (dados.js).
  const form = $('#form-orc');
  if (form) {
    const F = D.formulario || { perfis: [], finalidades: [], areas: [] };
    const erro = $('#form-erro'), previa = $('#form-previa'), avisoInteresse = $('#form-interesse');
    const so = (v) => v.replace(/\D/g, '');
    const selPerfil = $('#f-perfil'), selFin = $('#f-finalidade'), selArea = $('#f-area'), selServ = $('#f-servico');
    const h1 = $('.pg-topo h1'), tituloPadrao = h1 ? h1.textContent : '';
    const areaDe = (id) => F.areas.find((a) => a.id === id);
    const servicoDe = (id) => { for (const a of F.areas) { const s = a.servicos.find((x) => x[0] === id); if (s) return { area: a, s }; } return null; };
    const fin = (id) => F.finalidades.find((f) => f[0] === id);

    // Áreas: as mais indicadas para o perfil aparecem primeiro, sem esconder as outras
    const montarAreas = () => {
      const atual = selArea.value, p = selPerfil.value;
      const opt = (a) => `<option value="${a.id}">${esc(a.titulo)}</option>`;
      const ind = p ? F.areas.filter((a) => a.perfis.includes(p)) : [];
      const outras = F.areas.filter((a) => !ind.includes(a));
      selArea.innerHTML = '<option value="">Selecione</option>' + (ind.length
        ? `<optgroup label="Mais indicadas para o seu perfil">${ind.map(opt).join('')}</optgroup><optgroup label="Outras áreas">${outras.map(opt).join('')}</optgroup>`
        : outras.map(opt).join(''));
      selArea.value = atual;
    };
    // Serviços da área escolhida (os outros campos não são apagados)
    const montarServicos = (manter) => {
      const a = areaDe(selArea.value);
      if (!a) { selServ.innerHTML = '<option value="">Escolha antes a área de interesse</option>'; selServ.disabled = true; return; }
      selServ.innerHTML = '<option value="">Selecione</option>' + a.servicos.map(([v, t]) => `<option value="${v}">${esc(t)}</option>`).join('');
      selServ.disabled = false;
      if (manter && a.servicos.some((s) => s[0] === manter)) selServ.value = manter;
    };
    // Título da página, botão e aviso conforme a finalidade
    const ajustar = () => {
      const f = fin(selFin.value);
      $('#form-enviar').textContent = f ? f[2] : 'Solicitar proposta';
      if (h1) h1.textContent = f ? f[3] : tituloPadrao;
      if (avisoInteresse) avisoInteresse.hidden = selFin.value !== 'app';
    };

    // Chegou por um botão do site (?interesse=<área ou serviço>): preenche o que der, e a pessoa pode trocar tudo
    const interesse = new URLSearchParams(location.search).get('interesse');
    const achado = interesse && (areaDe(interesse) ? { area: areaDe(interesse), s: null } : servicoDe(interesse));
    if (achado) {
      const extra = (achado.s && achado.s[2]) || {};
      selPerfil.value = extra.perfil || achado.area.perfil || '';
      selFin.value = extra.finalidade || 'proposta';
    }
    montarAreas();
    if (achado) selArea.value = achado.area.id;
    montarServicos(achado && achado.s && achado.s[0]);
    ajustar();

    selPerfil.addEventListener('change', montarAreas);
    selArea.addEventListener('change', () => montarServicos(selServ.value));
    selFin.addEventListener('change', ajustar);
    selServ.addEventListener('change', () => {
      const r = servicoDe(selServ.value), extra = (r && r.s[2]) || {};
      if (extra.finalidade && !selFin.value) { selFin.value = extra.finalidade; ajustar(); }
    });
    $('#f-tel').addEventListener('input', (e) => {
      const d = so(e.target.value).slice(0, 11);
      e.target.value = d.length > 10 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
        : d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
        : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d;
    });
    form.addEventListener('reset', () => setTimeout(() => { montarAreas(); montarServicos(); ajustar(); }));

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const nome = $('#f-nome').value.trim(), email = $('#f-email').value.trim(), tel = so($('#f-tel').value), msg = $('#f-msg').value.trim();
      $$('.invalido', form).forEach((el) => el.classList.remove('invalido'));
      erro.classList.remove('ok'); previa.hidden = true;
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email), telOk = tel.length >= 10 && tel.length <= 11;
      const faltas = [];
      if (nome.length < 2) faltas.push(['#f-nome', 'seu nome completo']);
      if (email && !emailOk) faltas.push(['#f-email', 'um e-mail válido']);
      if (tel && !telOk) faltas.push(['#f-tel', 'um telefone/WhatsApp com DDD']);
      if (!emailOk && !telOk && !(email || tel)) faltas.push(['#f-email', 'um meio de contato (e-mail ou telefone/WhatsApp)']);
      if (!selFin.value) faltas.push(['#f-finalidade', 'a finalidade']);
      if (!selArea.value) faltas.push(['#f-area', 'a área de interesse']);
      if (!selServ.value) faltas.push(['#f-servico', 'o serviço desejado']);
      if (!$('#f-ok').checked) faltas.push(['#f-ok', 'a sua ciência da política de privacidade']);
      if (faltas.length) {
        faltas.forEach(([s]) => $(s).classList.add('invalido'));
        erro.textContent = 'Falta informar ' + faltas.map((f) => f[1]).join(', ') + '.';
        $(faltas[0][0]).focus();
        return;
      }
      const txt = (sel) => sel.value ? sel.selectedOptions[0].text : '';
      // Mesmo formato que a Central de Atendimento (FIDELIS ADMIN) vai receber no banco
      const pedido = { finalidade: selFin.value, area: selArea.value, servico: selServ.value, perfil: selPerfil.value, nome,
        email: emailOk ? email : '', telefone: telOk ? tel : '', mensagem: msg, consentimento: true, origem: location.pathname + location.search };
      const abertura = { proposta: 'Olá, FIDELIS! Gostaria de uma proposta.', duvida: 'Olá, FIDELIS! Tenho uma dúvida.', suporte: 'Olá, FIDELIS! Preciso de suporte com as ferramentas.',
        app: 'Olá, FIDELIS! Tenho interesse no Aplicativo FIDELIS MEI (ainda não é contratação).', outros: 'Olá, FIDELIS!' }[pedido.finalidade];
      const texto = [abertura, `*Nome:* ${nome}`, pedido.email && `*E-mail:* ${pedido.email}`, pedido.telefone && `*Telefone/WhatsApp:* ${$('#f-tel').value}`,
        pedido.perfil && `*Perfil:* ${txt(selPerfil)}`, `*Finalidade:* ${txt(selFin)}`, `*Área:* ${txt(selArea)}`, `*Serviço:* ${txt(selServ)}`, msg && `*Informações:* ${msg}`].filter(Boolean).join('\n');
      const api = form.dataset.api || D.atendimentoApi;
      if (api) {
        // Futuro: Central de Atendimento. O protocolo só aparece se o servidor confirmar o registro.
        try {
          const r = await fetch(api, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(pedido) });
          const d = r.ok ? await r.json() : null;
          if (!d || !d.protocolo) throw new Error('sem protocolo');
          erro.textContent = `Solicitação registrada. Protocolo ${d.protocolo}.`;
        } catch (falha) { erro.textContent = 'Não foi possível registrar a solicitação agora. Tente novamente em instantes.'; return; }
      } else if (D.whatsapp) {
        window.open(`https://wa.me/${D.whatsapp}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
        erro.textContent = 'Pronto! Abrimos o WhatsApp com a sua solicitação. É só tocar em enviar.';
      } else {
        // Demonstrativo: nada é registrado nem enviado. Mostra como a mensagem chegaria.
        previa.innerHTML = '<b>Demonstração:</b> esta solicitação não foi registrada nem enviada. Ela chegaria assim:<pre>' + esc(texto) + '</pre>';
        previa.hidden = false;
        erro.textContent = 'Prévia montada (abaixo). Nenhuma solicitação foi enviada.';
      }
      erro.classList.add('ok');
      registrar('Formulário enviado (' + txt(selFin) + ' · ' + txt(selServ) + ')');
    });
  }
})();
