# Changelog

## 0.6.2 — 04/12/2026 · página inicial mais objetiva
- Abertura: só a descrição mudou. O título e os 2 botões continuam iguais.
- Saiu a seção "Do que você precisa?" (8 atalhos). "Nossos serviços" vem logo após a abertura. Um teste confere que todos os antigos destinos continuam acessíveis a partir da página inicial.
- FIDELIS MEI: descrição nova, a frase "incluso nos planos contábeis elegíveis, sem cobrança adicional, após seu lançamento" e 3 destaques em vez de 6. A contratação separada fica só na página FIDELIS MEI.
- Quem somos: texto curto, link "Conheça nossa história e nossos valores" e, à direita, o emblema oficial em um cartão azul-marinho com o slogan, no lugar dos 3 cartões dos símbolos (que continuam na página Sobre).

## 0.6.1 — 04/12/2026 · formulário de solicitação e Área do Cliente
- **Formulário** (`/proposta/`): título "Como podemos ajudar você?", e-mail novo e pelo menos um contato obrigatório (e-mail ou telefone). Perfil com 6 opções, finalidade (proposta, dúvida, suporte, interesse no aplicativo, outros) e **área → serviço** dependentes, com 7 áreas e uma opção de orientação em cada uma. Título e botão mudam conforme a finalidade, e os links antigos (`?interesse=`) continuam preenchendo tudo.
- Cadastro único de perfis, finalidades, áreas e serviços em `conteudo.mjs` (vai para `dados.js`), pronto para o FIDELIS ADMIN. Saíram as listas duplicadas `meiAssuntos` e `atendimentoAssuntos`.
- O formulário é marcado como **demonstrativo**: sem WhatsApp nem API, mostra só a prévia, sem protocolo. Já monta o pedido no formato da futura Central de Atendimento.
- **Área do Cliente**: descrição nova e 6 benefícios em 2 linhas de 3, com ícones azul-marinho e dourado, ainda marcados como em desenvolvimento.
- Barra de testes: 3 casos do formulário (avisos, troca de área sem perder dados, prévia sem envio) e verificação dos assuntos pelo cadastro único.

## 0.6.0 — 04/12/2026 · Central de Atendimento e rodapé em 4 colunas
- **Contato** virou **Central de Atendimento**: novo cabeçalho e 4 opções (contratar, dúvida, já sou cliente, suporte às ferramentas), cada uma com a sua situação ("Atendimento em preparação" / "Em desenvolvimento"). Abaixo, "Nossos canais de atendimento", que só mostra o que está cadastrado.
- Formulário: novo grupo "Atendimento" (dúvida e suporte às ferramentas), com o botão "Enviar solicitação". Continua mostrando só a prévia enquanto não houver WhatsApp oficial.
- **Rodapé global** em 4 colunas: FIDELIS, Nossos serviços, Atendimento e Institucional. "Instalar o app no celular" virou "Adicionar o site FIDELIS à tela inicial". Espaço preparado para CNPJ, CRC, responsável e endereço, que só aparecem quando cadastrados.
- Dados da empresa centralizados em `empresa` (`conteudo.mjs`), com `redes` e `horario`, prontos para virem do FIDELIS ADMIN.
- Barra de testes: casos novos da Central de Atendimento e do rodapé.

## 0.5.4 — 04/12/2026 · topos centralizados e aba Conteúdos retirada
- O topo azul-marinho de todas as páginas (selo, título, texto e botões) agora fica centralizado, igual ao de Ferramentas.
- A aba **Conteúdos** saiu do menu e do sitemap, a pedido do Wesley (não vai trabalhar com isso). O endereço antigo `/conteudos/` leva ao início, com um link de reserva.

## 0.5.3 — 04/12/2026 · topo da página Ferramentas centralizado (sugestão #011)
- O selo "Tecnologia FIDELIS", o título e o texto do topo de Ferramentas agora ficam centrados. Os topos das outras páginas não mudaram.

## 0.5.2 — 04/12/2026 · funcionalidades do aplicativo centralizadas (sugestão #010 de 04/12)
- FIDELIS MEI: o título "Funcionalidades previstas" e a nota do aplicativo estavam presos à esquerda em telas largas; agora ficam centrados.
- Os 7 cartões passam a se distribuir a partir do centro (3 + 3 + 1 no computador, 2 + 2 + 2 + 1 no tablet). O último cartão fica no meio, em vez de ocupar a linha inteira.

## 0.5.1 — 03/12/2026 · ferramentas gratuitas × exclusivas (sugestões #006 a #010)
- FIDELIS MEI: cabeçalho do aplicativo centralizado (#006). Na seção Ferramentas da página, só o simulador de faturamento tem link; MEI x ME e custo de contratação aparecem com cadeado.
- Ferramentas: novo topo "Tecnologia FIDELIS" (#007); 2 ferramentas gratuitas com "Experimentar ferramenta" e 4 exclusivas para clientes, com cadeado e sem link (#008); chamada "Seja cliente FIDELIS"; seção "Exclusividade FIDELIS" com 4 categorias de recursos planejados e a chamada "Quero ser cliente FIDELIS" (#009).
- Início: a seção de ferramentas mostra só as 2 gratuitas, com o título "Conheça nossas ferramentas e soluções digitais" (#010).
- As páginas das ferramentas exclusivas continuam geradas para conferência, fora dos links e do sitemap (isso não é proteção de acesso). Nenhum cálculo foi alterado.
- Barra de testes: caso novo que confere que nenhuma página pública leva às ferramentas exclusivas.

## 0.3.1 — 25/11/2026 · simulação MEI x ME
- Nova ferramenta em validação: **Simulação MEI x ME** (`/ferramentas/mei-x-me/`), que compara o custo anual do MEI (DAS de 2026) com o de uma microempresa no Simples Nacional (Anexos I, II e III), mais o INSS do pró-labore.
- Cálculo no navegador conferido contra o da plataforma em 3.000 casos aleatórios, sem diferença.
- Barra de testes: os casos das ferramentas passaram a incluir a MEI x ME.

## 0.3.0 — 25/11/2026 · ferramentas gratuitas em validação
- **5 ferramentas funcionando para teste:** limite do MEI, salário líquido, férias, rescisão e custo de contratação, cada uma na sua página (`/ferramentas/<nome>/`).
- O cálculo roda no navegador (`calculos.js`) com as mesmas regras, textos e arredondamento da plataforma. Foram conferidos 9.500 casos aleatórios contra o cálculo do servidor, sem nenhuma diferença.
- Tabelas de 2026 (INSS, IRRF com a redução da Lei 15.270/2025, salário mínimo, FGTS) e limites do MEI marcadas como **pendentes de revisão** do contador. Cada resultado mostra premissas, fontes e data de referência.
- Barra de testes: 3 casos novos (páginas das ferramentas, valores conferidos à mão e formulário com cliques).

## 0.2.1 — 24/11/2026 · app instalável
- **Correção:** o site não era instalável. Faltavam o manifesto e o service worker, então o atalho no celular abria só como página comum e podia mostrar uma versão antiga por até 10 minutos (cache do GitHub Pages).
- `manifest.webmanifest` (nome, ícones do emblema, tela cheia, azul-marinho) e `sw.js` "rede primeiro", gerados a cada publicação com versão nova. Quem tem o app instalado recebe a atualização sozinho, e a página recarrega.
- O `kit/pwa.js` registra o `sw.js` da raiz em qualquer página (antes falhava em subpastas como `/servicos/mei/`).
- Link "📲 Instalar o app no celular" no rodapé, com instruções para Android, iPhone e computador.

## 0.2.0 — 24/11/2026 · protótipo alinhado ao prompt mestre
- O site passou a ter **16 páginas** com URLs amigáveis (`/servicos/mei/`, `/espaco-mei/`, `/fidelis-mei/` …), geradas a partir de `scripts/conteudo.mjs` com `scripts/gerar-site.mjs`.
- Menu com os 10 itens do prompt; abertura com "Segurança para o seu negócio. Confiança para o seu futuro." e 3 botões; bloco "Do que você precisa?" com 8 opções.
- Serviços reorganizados pelo prompt (MEI, empresariais, Imposto de Renda, trabalhista), com situação ativo / sob consulta / futuro.
- Páginas de Espaço MEI (com links oficiais conferidos), FIDELIS MEI (em desenvolvimento, sem preços), Ferramentas (em breve), Conteúdos, Área do cliente, Contato, Privacidade e Termos (minutas).
- **Removidos todos os dados inventados** (e-mail, Instagram, telefone, endereço, mapa, "igrejas", prazos de resposta). Aparecem como "a definir".
- Paleta do prompt como tokens; texto dourado só em fundo escuro.
- Formulário de proposta com consentimento (LGPD) e prévia do pedido enquanto não há WhatsApp oficial.
- Testes do kit: todas as páginas abrem, links das necessidades, serviços por grupo, **varredura de dados inventados**, app sem preço, links oficiais, formulário.
- Documentos da Fase 0 em `docs/`. Servidor PHP do kit removido (o backend será Python).

## 0.1.0 — 24/11/2026 · primeiro protótipo
- Site de uma página feito antes de receber o prompt mestre (substituído pela 0.2.0).
