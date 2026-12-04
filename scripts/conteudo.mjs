/* CONTEÚDO CENTRAL DO SITE FIDELIS (protótipo)
 * Tudo o que aparece no site sai daqui: dados da empresa, menu, serviços, ferramentas e dúvidas.
 * Regra do prompt mestre: NÃO inventar dados. Campo vazio ('') aparece no site como "a definir".
 * Depois de editar: node scripts/gerar-site.mjs
 */

/* CONFIGURAÇÃO CENTRAL DOS DADOS DA EMPRESA
 * Hoje fica aqui; no futuro virá do painel FIDELIS ADMIN, sem editar página por página.
 * Campo vazio = o site esconde o campo e o botão correspondente (rodapé, Contato e topo). */
export const empresa = {
  nome: 'FIDELIS',
  nomeCompleto: 'FIDELIS – Contabilidade & Consultoria',
  slogan: 'Confiança que gera futuro',
  cidade: 'Brasília – DF',
  // ↓ a definir pelo proprietário (deixe '' enquanto não houver o dado real)
  whatsapp: '',          // só números com DDI, ex.: '5561900000000'
  telefone: '',
  email: '',
  instagram: '',         // usuário sem @
  endereco: '',          // vazio = sem endereço físico divulgado
  cnpj: '',
  razaoSocial: 'FIDELIS – Contabilidade & Consultoria', // autorizado pelo Wesley em 27/11/2026 (sem CNPJ ainda)
  responsavel: '',       // nome do contador responsável
  crc: '',               // ex.: 'CRC-DF 000000/O-0'
  horario: '',          // ex.: 'Segunda a sexta, das 8h às 18h'
  redes: []             // ex.: [{ nome: 'Instagram', url: 'https://instagram.com/...' }]
};

// URL pública (usada no sitemap e no Open Graph)
export const urlBase = 'https://wesleysimone.github.io/fidelis-site/';

// Menu principal (ordem do prompt mestre, item 6.1). "botao" = aparece como botão.
export const menu = [
  { rotulo: 'Início', href: '' },
  { rotulo: 'Sobre', href: 'sobre/' },
  { rotulo: 'Serviços', href: 'servicos/' },
  { rotulo: 'FIDELIS MEI', href: 'fidelis-mei/' },
  { rotulo: 'Ferramentas', href: 'ferramentas/' },
  { rotulo: 'Contato', href: 'contato/' },
  { rotulo: 'Área do cliente', href: 'area-do-cliente/', botao: 'linha' },
  { rotulo: 'Solicitar proposta', href: 'proposta/', botao: 'ouro' }
];

// Área "Do que você precisa?" (prompt 6.2)
export const necessidades = [
  { rotulo: 'Quero abrir um MEI', href: 'fidelis-mei/#abertura' },
  { rotulo: 'Já sou MEI', href: 'fidelis-mei/#servicos' },
  { rotulo: 'Quero regularizar minha empresa', href: 'servicos/empresas/#regularizacao' },
  { rotulo: 'Quero abrir uma empresa', href: 'servicos/empresas/' },
  { rotulo: 'Preciso declarar meu Imposto de Renda', href: 'servicos/imposto-de-renda/' },
  { rotulo: 'Preciso de consultoria trabalhista', href: 'servicos/trabalhista/' },
  { rotulo: 'Preciso organizar as finanças do meu negócio', href: 'fidelis-mei/#aplicativo' },
  { rotulo: 'Quero conhecer as ferramentas gratuitas', href: 'ferramentas/' }
];

/* Serviços (prompt 6.3). situacao: 'ativo' | 'consulta' (sob consulta) | 'futuro' | 'inativo' (não aparece)
 * Todos começam 'ativo' porque foram listados pelo proprietário para divulgação — confirmar um a um. */
export const gruposServicos = [
  {
    id: 'mei', titulo: 'Serviços para o MEI', icone: 'mei',
    resumo: 'Abertura, regularização, declaração anual, acompanhamento contábil e orientação sobre crescimento empresarial.',
    // detalhes na página FIDELIS MEI (/servicos/mei/ redireciona para lá)
    pagina: 'fidelis-mei/#servicos',
    itens: [
      ['Orientação para formalização', 'ativo'], ['Abertura de MEI', 'ativo'], ['Alteração cadastral', 'ativo'],
      ['Baixa de MEI', 'ativo'], ['Regularização de débitos', 'ativo'], ['Parcelamento', 'ativo'],
      ['Declaração anual DASN-SIMEI', 'ativo'], ['Orientação sobre emissão de notas fiscais', 'ativo'],
      ['Controle de faturamento', 'ativo'], ['Consultoria sobre desenquadramento', 'ativo'],
      ['Migração de MEI para ME', 'ativo'], ['Acompanhamento mensal', 'ativo']
    ]
  },
  {
    id: 'empresas', titulo: 'Serviços empresariais', icone: 'empresa',
    resumo: 'Abertura, alterações, regularização e orientação sobre o melhor enquadramento tributário.',
    itens: [
      ['Abertura de empresas', 'ativo'], ['Alterações contratuais', 'ativo'], ['Encerramento de empresas', 'ativo'],
      ['Regularização empresarial', 'ativo', 'regularizacao'], ['Consultoria contábil', 'ativo'], ['Consultoria tributária', 'ativo'],
      ['Orientação sobre regimes tributários', 'ativo'], ['Simples Nacional', 'ativo']
    ]
  },
  {
    id: 'imposto-de-renda', titulo: 'Imposto de Renda', icone: 'ir',
    resumo: 'Declaração de pessoa física com cuidado, incluindo a análise dos rendimentos do titular de MEI.',
    itens: [
      ['Declaração de Imposto de Renda Pessoa Física', 'ativo'], ['Orientação tributária', 'ativo'],
      ['Retificação de declarações', 'ativo'], ['Regularização de pendências', 'ativo'],
      ['Análise dos rendimentos do titular de MEI', 'ativo']
    ]
  },
  {
    id: 'trabalhista', titulo: 'Departamento pessoal e área trabalhista', icone: 'pessoas',
    resumo: 'Consultoria e auditoria de folha para reduzir riscos e custos com a sua equipe.',
    itens: [
      ['Consultoria trabalhista', 'ativo'], ['Auditoria de folha de pagamento', 'ativo'], ['Conferência de rescisões', 'ativo'],
      ['Revisão de encargos', 'ativo'], ['Diagnóstico de riscos trabalhistas', 'ativo'],
      ['Orientações sobre admissões, férias e desligamentos', 'ativo'], ['Simulação de custos de contratação', 'ativo']
    ]
  }
];

/* Ferramentas (prompt 7; reestruturadas pelas sugestões #007 a #010 de 03/12/2026).
 * situacao 'teste': funcionam no protótipo para conferência, com tabelas pendentes de revisão do contador.
 * acesso 'publico': demonstração gratuita, aparece no site. acesso 'cliente': recurso exclusivo para clientes FIDELIS,
 * fora da navegação pública até a área do cliente existir (a proteção real será feita no backend, por permissão).
 * Futuro: o administrador vai escolher em cada ferramenta se é pública, exclusiva, em validação ou indisponível. */
export const ferramentas = [
  { nome: 'Calculadora de salário líquido', slug: 'salario-liquido', situacao: 'teste', acesso: 'publico', desc: 'Descontos de INSS e IRRF com a tabela vigente e a data de referência.',
    card: ['Calculadora de Salário Líquido', 'Simule quanto você poderá receber após os descontos de INSS, IRRF e demais valores informados.'], icone: 'dinheiro', acao: 'Calcular agora' },
  { nome: 'Simulador de limite e faturamento do MEI', slug: 'limite-mei', situacao: 'teste', acesso: 'publico', desc: 'Veja quanto do limite anual você já usou e a projeção até dezembro.',
    card: ['Simulador de Faturamento MEI', 'Acompanhe seu limite anual e simule o faturamento do seu negócio até o final do ano.'], icone: 'limite', acao: 'Simular agora' },
  { nome: 'Calculadora de férias', slug: 'calculadora-ferias', situacao: 'teste', acesso: 'cliente', desc: 'Valor das férias com o terço constitucional e os descontos.',
    card: ['Calculadora de Férias', 'Planeje as férias da equipe sabendo com antecedência o valor, com o terço constitucional, o abono e os descontos.'], icone: 'sol', acao: 'Calcular agora' },
  { nome: 'Calculadora de rescisão trabalhista', slug: 'calculadora-rescisao', situacao: 'teste', acesso: 'cliente', desc: 'Estimativa das verbas rescisórias conforme o tipo de desligamento.',
    card: ['Calculadora de Rescisão Trabalhista', 'Estime as verbas rescisórias antes de um desligamento, conforme o salário, o tempo de serviço e o motivo.'], icone: 'maleta', acao: 'Calcular agora' },
  { nome: 'Custo de contratação de empregado', slug: 'custo-contratacao', situacao: 'teste', acesso: 'cliente', desc: 'Quanto um funcionário custa por mês, além do salário.',
    card: ['Calculadora de Custo de Contratação', 'Saiba quanto um novo funcionário vai custar por mês, com encargos e provisões, antes de contratar.'], icone: 'custo', acao: 'Calcular agora' },
  { nome: 'Simulação MEI x ME', slug: 'mei-x-me', situacao: 'teste', acesso: 'cliente', desc: 'Compare o custo de continuar MEI com o de virar ME no Simples Nacional.',
    card: ['Simulador MEI x ME', 'Compare os custos de continuar MEI ou migrar para microempresa e planeje a mudança no momento certo.'], icone: 'balanca', acao: 'Simular agora' }
];

/* Diferenciais tecnológicos planejados (#009). O planejamento completo fica em plataforma/docs/FERRAMENTAS.md. */
export const ferramentasCategorias = [
  ['pessoas', 'Soluções trabalhistas', ['Décimo terceiro salário', 'Horas extras', 'Adicional noturno', 'INSS', 'IRRF']],
  ['percentual', 'Planejamento tributário', ['Simples Nacional', 'Fator R', 'Pró-labore', 'Comparativo CLT x PJ']],
  ['crescimento', 'Gestão e crescimento do MEI', ['Desenquadramento do MEI', 'Imposto de Renda do titular', 'Planejamento do crescimento empresarial']],
  ['grafico', 'Gestão empresarial', ['Margem de lucro', 'Formação do preço de venda', 'Ponto de equilíbrio']]
];

/* FIDELIS MEI (prompt 5, 9, 10). Situação geral: em desenvolvimento. Preços NÃO aparecem (são estudo). */
export const appRecursos = [
  ['Receitas e despesas', 'Lançamentos simples, separando o que é faturamento do que não é.'],
  ['Faturamento e limite do MEI', 'Quanto do limite anual já foi usado, com alertas configuráveis.'],
  ['Projeção até o fim do ano', 'Estimativa com base no histórico, para agir antes do problema.'],
  ['Obrigações e DAS', 'Calendário com vencimentos e registro do pagamento.'],
  ['Relatório mensal de receitas', 'Consolidação do mês pronta para conferir e guardar em PDF.'],
  ['No computador e no celular', 'Instala como aplicativo, sem loja e sem baixar atualização.']
];

/* Calendário de categorias de conteúdo (prompt 22.1). Sem uso desde 04/12/2026: o Wesley tirou a aba Conteúdos (não vai trabalhar com isso). Mantido só como registro. */
export const categoriasConteudo = ['MEI', 'Abertura de empresas', 'Obrigações fiscais', 'Imposto de Renda', 'Simples Nacional', 'Departamento pessoal', 'Notas fiscais', 'Desenquadramento', 'Orientações financeiras'];

/* Links oficiais (prompt 14). Conferir periodicamente: os portais do governo mudam de endereço. */
export const linksOficiais = [
  ['Portal do Empreendedor (gov.br)', 'https://www.gov.br/empresas-e-negocios/pt-br/empreendedor', 'Abertura, alteração, baixa e serviços do MEI'],
  ['PGMEI – emitir o DAS', 'https://www8.receita.fazenda.gov.br/SimplesNacional/Aplicacoes/ATSPO/pgmei.app/Identificacao', 'Guia mensal do MEI'],
  ['DASN-SIMEI – declaração anual', 'https://www8.receita.fazenda.gov.br/SimplesNacional/Aplicacoes/ATSPO/dasnsimei.app/Identificacao', 'Declaração anual de faturamento'],
  ['Emissor Nacional de NFS-e', 'https://www.nfse.gov.br/EmissorNacional', 'Nota fiscal de serviço'],
  ['Consulta de CNPJ (Receita Federal)', 'https://solucoes.receita.fazenda.gov.br/servicos/cnpjreva/cnpjreva_solicitacao.asp', 'Situação cadastral da empresa'],
  ['Consulta optantes (Simples Nacional e SIMEI)', 'https://consopt.www8.receita.fazenda.gov.br/consultaoptantes', 'Confirme o enquadramento no Simples e no SIMEI'],
  ['Comprovante do MEI (CCMEI)', 'https://www.gov.br/empresas-e-negocios/pt-br/empreendedor/servicos-para-mei/emissao-de-comprovante-ccmei', 'Certificado da condição de MEI'],
  ['Atualização cadastral', 'https://www.gov.br/empresas-e-negocios/pt-br/empreendedor/servicos-para-mei/atualizacao-cadastral-de-mei', 'Alterar dados e atividades do MEI'],
  ['Baixa do MEI', 'https://www.gov.br/empresas-e-negocios/pt-br/empreendedor/servicos-para-mei/baixa-de-mei', 'Encerramento do MEI'],
  ['Pagamento e parcelamentos', 'https://www.gov.br/empresas-e-negocios/pt-br/empreendedor/servicos-para-mei/pagamento-de-contribuicao-mensal', 'DAS em atraso e parcelamento de débitos']
]; // links conferidos em 02/12/2026 — conferir de novo antes de publicar

/* Perguntas frequentes (prompt 6.2) — sem promessas nem números que dependam de validação */
export const duvidas = [
  ['Quais serviços a FIDELIS oferece?', 'Oferecemos serviços contábeis, fiscais, tributários e trabalhistas, incluindo abertura e regularização de empresas, acompanhamento de MEI, Imposto de Renda, consultoria e auditoria de folha de pagamento.'],
  ['O atendimento pode ser realizado totalmente online?', 'Sim. Nosso atendimento pode ser realizado de forma digital, facilitando o envio de documentos, a troca de informações, as orientações e o acompanhamento dos serviços contratados.'],
  ['Quero abrir uma empresa. Por onde devo começar?', 'A FIDELIS auxilia na análise da atividade empresarial, escolha da natureza jurídica, enquadramento tributário e procedimentos necessários à formalização do seu negócio.'],
  ['Como funciona a troca de contador?', 'Orientamos você durante a transição, auxiliando na transferência dos documentos e informações necessárias e na organização das responsabilidades contábeis.'],
  ['Minha empresa possui débitos ou pendências. Vocês podem ajudar?', 'Sim. Realizamos a análise da situação fiscal e orientamos sobre as alternativas disponíveis para regularização, parcelamento e cumprimento das obrigações pendentes.'],
  ['A FIDELIS realiza declaração de Imposto de Renda Pessoa Física?', 'Sim. Realizamos a elaboração e retificação de declarações, análise de rendimentos, orientação tributária e regularização de pendências relacionadas ao Imposto de Renda.'],
  ['Como a FIDELIS pode ajudar a reduzir riscos trabalhistas?', 'Por meio de consultoria trabalhista, auditoria de folha de pagamento, conferência de rescisões, revisão de encargos e identificação de possíveis irregularidades nas rotinas de departamento pessoal.'],
  ['Posso contratar apenas um serviço específico, sem mensalidade?', 'Sim. Além do acompanhamento mensal, disponibilizamos serviços avulsos conforme a necessidade de cada cliente.'],
  ['Quanto custam os serviços da FIDELIS?', 'Os honorários são definidos conforme o serviço solicitado, a complexidade das atividades e as necessidades do cliente. Após uma análise inicial, apresentamos uma proposta detalhada e transparente.']
];
export const duvidasAntigas = [ // substituídas pela sugestão #007 (guardadas para consulta)
  ['O que é o MEI?', 'O Microempreendedor Individual é a forma simplificada de formalizar quem trabalha por conta própria. Ele tem limite anual de faturamento e uma lista de atividades permitidas, definidos em lei, e paga os tributos em uma guia mensal (DAS).'],
  ['Meu faturamento está crescendo. Posso continuar MEI?', 'Depende do quanto você fatura no ano e de outras condições do enquadramento. Quando o faturamento se aproxima do limite, vale fazer uma análise preventiva para planejar a mudança para microempresa (ME) no momento certo, sem multas nem surpresas.'],
  ['O aplicativo FIDELIS MEI já está disponível?', 'Ainda não. Ele está em desenvolvimento. Será um benefício incluso nos planos de acompanhamento contábil elegíveis, e também poderá ser contratado separadamente.'],
  ['Como funciona a troca de contador?', 'Você nos autoriza, combinamos a data de início e cuidamos da transição dos documentos com o contador anterior, sem interromper as suas obrigações.'],
  ['Quanto custam os serviços?', 'Depende do serviço e da situação da sua empresa. Depois de entender a sua necessidade, enviamos uma proposta com o escopo e os honorários por escrito.']
];
/* PÁGINA INICIAL — textos aprovados pelo Wesley nas sugestões #003, #004 e #006 (28/11/2026). */
export const inicioServicos = [
  { id: 'mei', href: 'fidelis-mei/#servicos', titulo: 'Serviços para o MEI', icone: 'mei', botao: 'Conheça as soluções para MEI',
    texto: 'Abertura, regularização, declaração anual, controle de faturamento e acompanhamento mensal do seu negócio.' },
  { id: 'empresas', titulo: 'Contabilidade Empresarial', icone: 'empresa', botao: 'Soluções para sua empresa',
    texto: 'Abertura e alteração de empresas, regularização, assessoria contábil, fiscal e planejamento tributário.' },
  { id: 'imposto-de-renda', titulo: 'Imposto de Renda', icone: 'ir', botao: 'Saiba mais sobre o IRPF',
    texto: 'Elaboração e retificação de declarações, análise de rendimentos e regularização de pendências fiscais de pessoas físicas.' },
  { id: 'trabalhista', titulo: 'Departamento Pessoal e Consultoria Trabalhista', icone: 'pessoas', botao: 'Conheça nossos serviços trabalhistas',
    texto: 'Consultoria trabalhista, auditoria de folha de pagamento, conferência de rescisões, revisão de encargos e prevenção de riscos.' }
];

export const inicioApp = [
  ['financeiro', 'Controle financeiro', 'Registre suas receitas e despesas e acompanhe os resultados do seu negócio.'],
  ['limite', 'Controle do limite do MEI', 'Acompanhe seu faturamento anual e receba alertas ao se aproximar do limite permitido.'],
  ['crescimento', 'Planejamento e crescimento', 'Projete seu faturamento e antecipe a necessidade de migrar para outro enquadramento empresarial.'],
  ['agenda', 'Obrigações e DAS', 'Organize seus vencimentos, pagamentos e obrigações fiscais em um só lugar.'],
  ['relatorio', 'Relatórios financeiros', 'Acompanhe suas receitas mensais e gere relatórios em PDF para facilitar sua organização.'],
  ['celular', 'Acesse de onde estiver', 'Utilize pelo computador ou instale o aplicativo diretamente no celular, em dispositivos compatíveis.']
];

export const inicioSimbolos = [
  ['cruz', 'Cruz — Fé e princípios', 'Representa nossa fé cristã, fundamento da honestidade, da ética e do compromisso que orientam nosso trabalho.'],
  ['coluna', 'Coluna — Solidez e segurança', 'Representa a estrutura, a responsabilidade e a confiança necessárias para sustentar cada negócio.'],
  ['arco', 'Arco ascendente — Crescimento e futuro', 'Representa a evolução, o desenvolvimento e a busca pelo crescimento sustentável dos nossos clientes.']
];

/* PÁGINA SOBRE — textos das sugestões de 01/12/2026. */
export const sobreSimbolos = [
  ['cruz', 'Cruz — Fé e valores', 'A fé cristã como fundamento da nossa atuação, guiando nossas escolhas com honestidade, ética e responsabilidade.'],
  ['coluna', 'Coluna — Solidez e confiança', 'Estrutura, organização e conhecimento técnico para oferecer segurança na condução dos negócios.'],
  ['arco', 'Arco ascendente — Crescimento e evolução', 'Compromisso com o desenvolvimento sustentável, a prosperidade e o futuro dos nossos clientes.']
];

export const sobreValores = [
  ['fidelidade', 'Fidelidade', 'Compromisso com a confiança depositada por cada cliente.'],
  ['honestidade', 'Honestidade e ética', 'Transparência e integridade em todas as relações.'],
  ['balanca', 'Justiça e prudência', 'Responsabilidade e equilíbrio na orientação das decisões.'],
  ['agenda', 'Responsabilidade', 'Respeito aos compromissos e às obrigações assumidas.'],
  ['estrela', 'Excelência no trabalho', 'Dedicação, qualidade técnica e aperfeiçoamento contínuo.'],
  ['pessoas', 'Compromisso com as pessoas', 'Respeito, atenção e atendimento humanizado.']
];

/* BLOCO DE ATENDIMENTO (final das páginas). Mudou aqui, muda em todas as páginas.
 * Páginas com assunto próprio (ex.: Espaço MEI) trocam só o título e o texto; botões e selos são sempre estes. */
export const blocoAtendimento = {
  titulo: 'Conte com a FIDELIS para suas necessidades contábeis.',
  texto: 'Seja para sua empresa, seu MEI ou suas obrigações pessoais, oferecemos orientação especializada e soluções adequadas às suas necessidades, com transparência e responsabilidade.',
  botaoProposta: 'Solicitar proposta',
  botaoContador: 'Fale com um contador',
  mensagemWhats: 'Olá! Quero falar com um contador da FIDELIS.',
  selos: ['Atendimento personalizado', 'Propostas transparentes', 'Atendimento online']
};

/* ===== PÁGINA FIDELIS MEI — central do microempreendedor (reestruturação de 02/12/2026) =====
 * "FIDELIS MEI" = o conjunto de soluções; "Aplicativo FIDELIS MEI" = o software. */
export const meiEtapas = [
  ['Análise da atividade', 'Verificação das atividades permitidas e das condições para enquadramento como MEI.'],
  ['Orientação e enquadramento', 'Análise das características do negócio, previsão de faturamento e demais requisitos aplicáveis.'],
  ['Formalização', 'Auxílio nos procedimentos necessários à abertura do MEI.'],
  ['Orientações após a abertura', 'Informações sobre pagamento do DAS, declaração anual, emissão de notas fiscais e organização do faturamento.']
];

// [ícone, título, texto, assunto do formulário de proposta]
export const meiServicos = [
  ['alerta', 'Regularização e débitos', 'Análise de pendências, regularização de obrigações e orientação sobre parcelamentos.', 'mei-regularizacao'],
  ['relatorio', 'Declaração anual', 'Elaboração, transmissão ou retificação da DASN-SIMEI, conforme o serviço contratado.', 'mei-declaracao'],
  ['agenda', 'Acompanhamento mensal', 'Orientação profissional sobre obrigações, faturamento e organização empresarial.', 'mei-acompanhamento'],
  ['editar', 'Alterações e baixa', 'Auxílio na atualização cadastral, alteração de atividades e encerramento do MEI.', 'mei-alteracao'],
  ['limite', 'Controle de faturamento', 'Acompanhamento do limite aplicável e orientação preventiva sobre possíveis excessos.', 'mei-faturamento'],
  ['crescimento', 'Desenquadramento e migração', 'Análise das condições de permanência como MEI e orientação para migração a outro enquadramento empresarial.', 'mei-migracao']
];

// [ícone, título, texto, situação] — 'dev' (em desenvolvimento) | 'futuro' (versão futura). Nada está disponível ao público ainda.
export const meiApp = [
  ['financeiro', 'Controle financeiro', 'Registro de receitas, despesas e acompanhamento dos resultados do negócio.', 'dev'],
  ['limite', 'Controle de faturamento', 'Acompanhamento do faturamento acumulado e do limite aplicável ao MEI.', 'dev'],
  ['crescimento', 'Planejamento empresarial', 'Projeções de faturamento e alertas preventivos sobre possíveis riscos de desenquadramento.', 'dev'],
  ['agenda', 'Obrigações e DAS', 'Calendário de vencimentos e controle dos pagamentos registrados pelo usuário.', 'dev'],
  ['relatorio', 'Relatórios', 'Organização das receitas mensais e geração de relatórios em PDF.', 'dev'],
  ['recibo', 'Gestão comercial', 'Cadastro de clientes e fornecedores, geração de orçamentos e recibos, conforme a etapa de desenvolvimento.', 'futuro'],
  ['celular', 'Acesso pelo computador e celular', 'Utilização pelo navegador e possibilidade de instalação como aplicativo (PWA) em dispositivos compatíveis.', 'dev']
];

export const meiPlanos = [
  { nome: 'FIDELIS MEI Digital', para: 'Para microempreendedores que desejam utilizar o aplicativo de gestão de forma independente, mesmo que já possuam outro contador.',
    itens: ['Controle de receitas e despesas.', 'Acompanhamento do faturamento.', 'Calendário de obrigações.', 'Relatórios financeiros.', 'Cadastro de clientes e fornecedores.', 'Orçamentos e recibos, conforme disponibilidade.'],
    aviso: 'Esta modalidade não inclui a execução de serviços contábeis nem consultoria profissional personalizada.',
    preco: 'Valores em definição', botao: 'Tenho interesse no aplicativo', assunto: 'app-interesse' },
  { nome: 'FIDELIS MEI Contábil', destaque: true, para: 'Para microempreendedores que desejam acompanhamento profissional da FIDELIS.',
    itens: ['Acompanhamento contábil conforme o escopo contratado.', 'Orientações personalizadas.', 'Acompanhamento das obrigações contratadas.', 'Controle e orientação sobre faturamento.', 'Planejamento preventivo de desenquadramento.', 'Central de documentos e solicitações, quando disponível.', 'Aplicativo FIDELIS MEI incluso nos planos elegíveis, sem cobrança adicional, após seu lançamento.'],
    preco: 'Valores conforme proposta comercial', botao: 'Solicitar proposta de acompanhamento', assunto: 'mei-acompanhamento' }
];

// Finalidade educativa: sem valores, limites ou prazos fixos (mudam com a legislação)
export const meiObrigacoes = [
  ['agenda', 'DAS mensal', 'Guia de pagamento que reúne os tributos aplicáveis ao MEI. O acompanhamento dos vencimentos ajuda a evitar atrasos, multas e juros.'],
  ['relatorio', 'Declaração anual DASN-SIMEI', 'Declaração utilizada para informar o faturamento do ano anterior, inclusive quando não houve receita no período.'],
  ['financeiro', 'Relatório mensal de receitas', 'Organização das receitas brutas mensais e dos documentos relacionados às operações do negócio.'],
  ['ir', 'Emissão de notas fiscais', 'Orientação sobre as situações em que a emissão de documentos fiscais é obrigatória, considerando a atividade e as regras aplicáveis.'],
  ['limite', 'Controle do faturamento', 'Acompanhamento do limite legal aplicável e das demais condições necessárias para permanecer enquadrado como MEI.']
];

// [slug da ferramenta, título, texto] — os cartões só levam às calculadoras que já existem em /ferramentas/
export const meiFerramentas = [
  ['limite-mei', 'Simulador de Faturamento MEI', 'Acompanhe o limite do seu MEI e projete o faturamento anual.'],
  ['mei-x-me', 'Simulador MEI x ME', 'Compare cenários tributários e avalie uma possível migração para microempresa.'],
  ['custo-contratacao', 'Calculadora de Custo de Contratação', 'Estime os custos envolvidos na contratação de um funcionário.']
];

// Respostas para revisão técnica do contador antes da publicação final
export const duvidasMei = [
  ['O que é o MEI?', 'O Microempreendedor Individual é uma forma simplificada de formalização empresarial, destinada às pessoas que exercem atividades permitidas e atendem às condições legais de enquadramento.'],
  ['Quanto custa abrir um MEI?', 'A formalização pelos canais oficiais do governo é gratuita. A FIDELIS oferece serviços profissionais de análise, orientação e acompanhamento, com honorários definidos previamente.'],
  ['Sou MEI. Preciso contratar um contador?', 'A contratação de contador geralmente não é obrigatória para o MEI. Entretanto, o acompanhamento profissional pode contribuir para a organização, o cumprimento das obrigações e a prevenção de problemas fiscais.'],
  ['Preciso pagar o DAS mesmo sem faturamento?', 'Em regra, a obrigação mensal permanece enquanto o MEI estiver ativo, ainda que não tenha ocorrido faturamento.'],
  ['Preciso entregar a declaração anual se não tive receitas?', 'Sim. A declaração anual deve ser apresentada mesmo quando não houver faturamento no ano de referência.'],
  ['Meu MEI possui débitos. Posso regularizar?', 'A FIDELIS pode analisar a situação e orientar sobre os procedimentos de regularização e as possibilidades de parcelamento disponíveis.'],
  ['Meu faturamento está crescendo. Posso continuar como MEI?', 'A permanência depende do faturamento e das demais condições legais de enquadramento. Uma análise preventiva pode auxiliar no planejamento de uma eventual migração.'],
  ['O aplicativo FIDELIS MEI já está disponível?', 'O aplicativo encontra-se em desenvolvimento. As funcionalidades e condições de acesso serão divulgadas conforme sua disponibilização.'],
  ['Posso utilizar o aplicativo sem contratar os serviços contábeis da FIDELIS?', 'Está prevista uma modalidade de assinatura independente, destinada aos microempreendedores que desejam utilizar exclusivamente o aplicativo.'],
  ['O aplicativo substitui o contador?', 'Não. O aplicativo é uma ferramenta de organização e gestão empresarial. A orientação profissional e a execução dos serviços contábeis dependem da contratação correspondente.']
];

// Endereços antigos que viraram redirecionamento (o GitHub Pages não faz 301: página estática com refresh + canônica + link)
/* Central de Atendimento (página Contato, 04/12/2026). [ícone, título, texto, botão, destino, situação] */
export const atendimentoOpcoes = [
  ['maleta', 'Quero contratar um serviço', 'Conheça nossas soluções e solicite uma proposta personalizada.', 'Solicitar proposta', 'proposta/', ''],
  ['chat', 'Tenho uma dúvida', 'Envie sua dúvida sobre nossos serviços ou atendimento.', 'Iniciar atendimento', 'proposta/?interesse=atendimento-duvida', 'Atendimento em preparação'],
  ['usuario', 'Já sou cliente FIDELIS', 'Acompanhe suas solicitações, documentos e serviços contratados.', 'Acessar área do cliente', 'area-do-cliente/', 'Em desenvolvimento'],
  ['suporte', 'Suporte às ferramentas', 'Solicite auxílio relacionado às ferramentas e soluções digitais da FIDELIS.', 'Solicitar suporte', 'proposta/?interesse=atendimento-suporte', 'Atendimento em preparação']
];

// Rodapé: coluna "Nossos serviços"
export const rodapeServicos = [
  ['Contabilidade Empresarial', 'servicos/empresas/'],
  ['Serviços para o MEI', 'fidelis-mei/#servicos'],
  ['Imposto de Renda', 'servicos/imposto-de-renda/'],
  ['Departamento Pessoal e Consultoria Trabalhista', 'servicos/trabalhista/']
];

/* ===== FORMULÁRIO DE SOLICITAÇÃO (proposta, dúvida, suporte, interesse) — 04/12/2026 =====
 * Cadastro ÚNICO de perfis, finalidades, áreas e serviços do formulário. O site lê daqui (vai para dados.js),
 * e no futuro estes cadastros virão do FIDELIS ADMIN (criar, editar, ativar e desativar), sem mexer no código.
 * ativo: false = some do formulário. Os ids são gravados no pedido e usados nos links ?interesse=<id>:
 * NÃO mudar um id que já existe (os botões do site e os links antigos dependem deles). */
export const formPerfis = [
  ['pf', 'Pessoa física'],
  ['autonomo', 'Profissional autônomo'],
  ['abrir-empresa', 'Pretendo abrir uma empresa'],
  ['mei', 'Microempreendedor Individual (MEI)'],
  ['empresa', 'Empresário ou representante de empresa'],
  ['outros', 'Outros']
];

// [id, rótulo, botão de envio, título da página]
export const formFinalidades = [
  ['proposta', 'Solicitar proposta comercial', 'Solicitar proposta', 'Como podemos ajudar você?'],
  ['duvida', 'Esclarecer uma dúvida', 'Enviar solicitação', 'Envie sua dúvida'],
  ['suporte', 'Solicitar suporte às ferramentas', 'Enviar solicitação', 'Suporte às ferramentas'],
  ['app', 'Manifestar interesse no aplicativo FIDELIS MEI', 'Registrar meu interesse', 'Interesse no aplicativo FIDELIS MEI'],
  ['outros', 'Outros assuntos', 'Enviar solicitação', 'Como podemos ajudar você?']
];

/* Áreas de interesse e serviços.
 * perfis: perfis para os quais a área aparece primeiro (as outras continuam disponíveis).
 * perfil: perfil sugerido quando a pessoa chega por um link desta área (ela pode trocar).
 * servicos: [id, nome, { perfil, finalidade } opcionais]. A última opção de cada área é para quem precisa de orientação. */
export const formAreas = [
  { id: 'mei', titulo: 'Serviços para o MEI', ativo: true, perfis: ['mei', 'abrir-empresa', 'autonomo'], perfil: 'mei', servicos: [
    ['mei-abertura', 'Abertura de MEI', { perfil: 'abrir-empresa' }],
    ['mei-regularizacao', 'Regularização e débitos'],
    ['mei-declaracao', 'Declaração anual DASN-SIMEI'],
    ['mei-acompanhamento', 'Acompanhamento mensal'],
    ['mei-alteracao', 'Alterações cadastrais'],
    ['mei-baixa', 'Baixa de MEI'],
    ['mei-faturamento', 'Controle de faturamento'],
    ['mei-migracao', 'Desenquadramento e migração'],
    ['mei-notas', 'Orientação sobre notas fiscais'],
    ['mei-orientacao', 'Ainda não sei, preciso de orientação']
  ] },
  { id: 'empresas', titulo: 'Contabilidade Empresarial', ativo: true, perfis: ['empresa', 'abrir-empresa'], perfil: 'empresa', servicos: [
    ['empresa-abertura', 'Abertura de empresa', { perfil: 'abrir-empresa' }],
    ['empresa-alteracao', 'Alteração contratual'],
    ['empresa-encerramento', 'Encerramento de empresa'],
    ['empresa-regularizacao', 'Regularização empresarial'],
    ['empresa-assessoria', 'Assessoria contábil e fiscal'],
    ['empresa-acompanhamento', 'Acompanhamento mensal'],
    ['empresa-orientacao', 'Ainda não sei, preciso de orientação']
  ] },
  { id: 'tributaria', titulo: 'Consultoria Tributária', ativo: true, perfis: ['empresa', 'mei', 'autonomo'], perfil: 'empresa', servicos: [
    ['trib-planejamento', 'Planejamento tributário'],
    ['trib-simples', 'Simples Nacional'],
    ['trib-enquadramento', 'Análise de enquadramento tributário'],
    ['trib-regularizacao', 'Regularização fiscal'],
    ['trib-parcelamento', 'Parcelamento de débitos'],
    ['trib-analise', 'Análise de tributos'],
    ['trib-orientacao', 'Ainda não sei, preciso de orientação']
  ] },
  { id: 'imposto-de-renda', titulo: 'Imposto de Renda Pessoa Física', ativo: true, perfis: ['pf', 'autonomo', 'mei'], perfil: 'pf', servicos: [
    ['ir-declaracao', 'Declaração anual'],
    ['ir-retificacao', 'Retificação de declaração'],
    ['ir-pendencias', 'Regularização de pendências'],
    ['ir-rendimentos', 'Análise de rendimentos'],
    ['ir-titular-mei', 'Imposto de Renda do titular de MEI', { perfil: 'mei' }],
    ['ir-orientacao', 'Ainda não sei, preciso de orientação']
  ] },
  { id: 'trabalhista', titulo: 'Departamento Pessoal e Consultoria Trabalhista', ativo: true, perfis: ['empresa', 'mei'], perfil: 'empresa', servicos: [
    ['trab-auditoria', 'Auditoria de folha de pagamento'],
    ['trab-rescisao', 'Conferência de rescisão'],
    ['trab-encargos', 'Revisão de encargos trabalhistas'],
    ['trab-riscos', 'Diagnóstico de riscos e passivos'],
    ['trab-orientacoes', 'Orientações sobre admissões, férias e desligamentos'],
    ['trab-custos', 'Simulação de custos de contratação'],
    ['trab-consultoria', 'Consultoria em departamento pessoal'],
    ['trab-orientacao', 'Ainda não sei, preciso de orientação']
  ] },
  { id: 'digital', titulo: 'Ferramentas e soluções digitais', ativo: true, perfis: ['mei', 'empresa', 'autonomo', 'pf'], servicos: [
    ['app-interesse', 'Interesse no aplicativo FIDELIS MEI', { perfil: 'mei', finalidade: 'app' }],
    ['ferr-exclusivas', 'Ferramentas exclusivas para clientes'],
    ['atendimento-suporte', 'Suporte técnico', { finalidade: 'suporte' }],
    ['digital-orientacao', 'Ainda não sei, preciso de orientação']
  ] },
  { id: 'outros', titulo: 'Outros assuntos', ativo: true, perfis: ['pf', 'autonomo', 'abrir-empresa', 'mei', 'empresa', 'outros'], servicos: [
    ['atendimento-duvida', 'Dúvidas sobre atendimento', { finalidade: 'duvida' }],
    ['nao-sei', 'Ainda não sei qual serviço preciso'],
    ['outro', 'Outro assunto', { finalidade: 'outros' }]
  ] }
];

/* Área do Cliente (04/12/2026). [ícone, título, texto]. Tudo em desenvolvimento: nada disto está disponível ainda.
 * Quando o login existir, a página mostra primeiro o acesso e deixa estes benefícios como informação complementar. */
export const portalBeneficios = [
  ['ir', 'Documentos e contratos', 'Envio, recebimento e consulta de documentos, contratos e relatórios disponibilizados pela FIDELIS.'],
  ['agenda', 'Obrigações e vencimentos', 'Acompanhamento das obrigações, prazos, pagamentos e pendências, conforme os serviços contratados.'],
  ['chat', 'Central de atendimento', 'Abertura de solicitações, acompanhamento de protocolos e comunicação com a FIDELIS.'],
  ['calc', 'Ferramentas exclusivas', 'Acesso a calculadoras, simuladores e recursos personalizados, conforme o plano contratado.'],
  ['maleta', 'Serviços contratados', 'Acompanhamento dos serviços em andamento, orientações, honorários e histórico de atendimento.'],
  ['celular', 'Aplicativo FIDELIS MEI', 'Acesso às funcionalidades de gestão empresarial para microempreendedores com planos elegíveis.']
];

export const redirecionamentos = [
  { de: 'espaco-mei/', para: 'fidelis-mei/', ancoras: { abrir: 'abertura', 'ja-sou-mei': 'servicos', 'links-oficiais': 'servicos-oficiais' } },
  { de: 'servicos/mei/', para: 'fidelis-mei/#servicos' },
  // aba Conteúdos retirada em 04/12/2026: quem tiver o endereço antigo vai para o início
  { de: 'conteudos/', para: '', aviso: 'A página Conteúdos foi retirada do site.' }
];
