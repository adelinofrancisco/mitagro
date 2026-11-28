export const companyInfo = {
  name: "MITAGRO",
  legalName: "MITAGRO, Lda.",
  slogan: "Cultivando parcerias, transformando comunidades",
  founded: 2014,
  country: "Angola",
  phone1: "(+244) 946 633 872",
  phone2: "(+244) 933 093 284",
  whatsapp: "244946633872",
  email: "geral@mitagro.ao",
  addressLuanda: "Base Logística de Distribuição — Luanda, Angola",
  addressHuambo: "Base Logística de Beneficiamento Primário — Huambo, Angola",
  aboutText1: "A Mitagro é uma empresa de direito e capital angolano que nasce em 2014, com o objetivo de comprar e distribuir produtos agrícolas nacionais em grande escala. Possui dois projetos essenciais que fornecem produtos à sua base logística de beneficiamento primário no Huambo, de onde são transportados à base logística em Luanda para beneficiamento final e distribuição aos clientes.",
  aboutText2: "Os dois projetos têm impactado diretamente a vida das comunidades rurais, integrando as populações no mercado de trabalho na nossa Fazenda Victória e fomentando a produção sustentável através da entrega de insumos agrícolas e compra de produções no Projeto Pinduka.",
  stats: [
    { label: "Colaboradores Diretos", value: "62", suffix: "+" },
    { label: "Colaboradores Indiretos", value: "234", suffix: "+" },
    { label: "Membros Familiares Beneficiados", value: "1.800", suffix: "+" },
    { label: "Agricultores Cadastrados (Pinduka)", value: "510", suffix: "" },
    { label: "Área de Fomento Agrícola", value: "765", suffix: " ha" },
    { label: "Anos de Experiência e Inovação", value: "10", suffix: " anos" },
  ]
};

export const fazendaVictoria = {
  name: "Fazenda Victória",
  subtitle: "Pilar de Produção Agroindustrial e Capacitação Rural",
  logo: "/FAZENDA.png",
  image: "/SobreFVictoria.png",
  location: "Estrada Nacional 250, Comuna do Lunge, Município de Bailundo, Província do Huambo",
  coordinates: "-12.380766, 16.063124",
  borders: "Rios Tchitonga e Esfinge",
  logisticsAdvantage: "A 28 km da estação ferroviária do Cachiungo ligada ao Corredor do Lobito",
  description: "A Fazenda Victória está localizada estrategicamente no planalto central angolano. Todos os produtos cultivados atendem rigorosos padrões de qualidade e abastecem grandes redes de supermercados em todo o território nacional. Funciona também como centro de experimentos agronómicos e plataforma de suporte técnico ao Projeto Pinduka.",
  pillars: [
    {
      title: "Produção Agrícola Industrial",
      desc: "Cultivo mecanizado em larga escala com técnicas avançadas de plantio e rotação de culturas.",
      icon: "Tractor"
    },
    {
      title: "Formação de Pequenos Agricultores",
      desc: "Capacitação técnica contínua em manejo sustentável, gestão de solo e produtividade.",
      icon: "GraduationCap"
    },
    {
      title: "Experimentos de Insumos",
      desc: "Campos de ensaios agronómicos para validação de sementes certificadas e corretivos.",
      icon: "FlaskConical"
    },
    {
      title: "Estágios Profissionais",
      desc: "Integração de jovens estudantes e técnicos angolanos na prática agroindustrial moderna.",
      icon: "Award"
    }
  ]
};

export const projetoPinduka = {
  name: "Projeto Pinduka",
  subtitle: "Fomento Agrícola e Inclusão das Comunidades Camponesas",
  logo: "/logo_pinduka.png",
  startedYear: 2018,
  coverage: "Províncias do Huambo, Bié e Cuanza Sul",
  description: "Iniciado em 2018, o Projeto Pinduka é uma iniciativa de grande impacto socioeconómico que visa acelerar a produção de pequenos produtores rurais através do modelo de fomento com ciclo fechado.",
  highlights: [
    { label: "Produtores Cadastrados", value: "510 agricultores" },
    { label: "Área Bruta Integrada", value: "765 hectares" },
    { label: "Área Intensiva de Fomento", value: "120 hectares (80 produtores de repolho/cebola/milho)" },
    { label: "Geração de Emprego Atual", value: "400 diretos e 1.300 indiretos" },
    { label: "Meta em Cruzeiro", value: "Até 3.000 empregos diretos" }
  ],
  workflow: [
    {
      step: "01",
      title: "Fornecimento de Insumos",
      desc: "Entrega de sementes selecionadas de alto rendimento, adubos e defensivos agrícolas aos produtores locais.",
      icon: "PackageCheck"
    },
    {
      step: "02",
      title: "Apoio Técnico Especializado",
      desc: "Acompanhamento agronómico no campo desde o preparo da terra até ao ponto ideal de maturação.",
      icon: "UsersCheck"
    },
    {
      step: "03",
      title: "Colheita Assistida",
      desc: "Operações de colheita mecanizada e manual com triagem na origem, minimizando desperdício.",
      icon: "Wheat"
    },
    {
      step: "04",
      title: "Beneficiamento & Distribuição",
      desc: "Transporte para a base logística no Huambo e escoamento rápido para as redes parceiras em Luanda.",
      icon: "Truck"
    }
  ]
};

export const products = [
  {
    id: "repolho",
    name: "Repolho Verde",
    category: "Hortícolas",
    image: "/Produtos/repolho-verde.png",
    description: "Repolho fresco, compacto e de folhas consistentes, produzido com irrigação monitorada no planalto.",
    specs: "Caixas calibradas de 15 a 20 kg | Calibre uniforme"
  },
  {
    id: "cebola",
    name: "Cebola Nacional",
    category: "Hortícolas",
    image: "/Produtos/Cebola.png",
    description: "Cebola com excelente cura e casca dourada resistente, ideal para longa conservação e mercado a granel.",
    specs: "Sacos de 10 kg e 25 kg | Seleção por tamanho"
  },
  {
    id: "batata-rena",
    name: "Batata Rena",
    category: "Hortícolas",
    image: "/Produtos/BATATA-RENA.png",
    description: "Batata de qualidade premium, textura firme e polpa clara, colhida nas melhores parcelas do Huambo.",
    specs: "Embalagens de 20 kg | Lavada e escovada"
  },
  {
    id: "batata-doce",
    name: "Batata-doce",
    category: "Hortícolas",
    image: "/Produtos/batata_doce.png",
    description: "Rica em nutrientes e sabor naturalmente doce, cultivada de forma orgânica e sustentável.",
    specs: "Sacos ventilados de 20 kg"
  },
  {
    id: "inhame",
    name: "Inhame Selecionado",
    category: "Hortícolas",
    image: "/Produtos/inhame.png",
    description: "Tubérculo tradicional de alta digestibilidade e energia, selecionado manualmente.",
    specs: "Acondicionado em caixas respiráveis"
  },
  {
    id: "milho",
    name: "Milho Verde",
    category: "Cereais",
    image: "/Produtos/milho-verde-.png",
    description: "Espigas viçosas e doces com grãos bem preenchidos, perfeitas para consumo direto ou processamento.",
    specs: "Fardos selecionados | Colheita diária"
  },
  {
    id: "feijao",
    name: "Feijão Manteiga",
    category: "Cereais",
    image: "/Produtos/feijao_manteiga.png",
    description: "Grão limpo, com cozedura macia e sabor inconfundível, muito apreciado na mesa angolana.",
    specs: "Sacos de 25 kg e 50 kg"
  },
  {
    id: "limao",
    name: "Limão Fresco",
    category: "Frutas",
    image: "/Produtos/limao.png",
    description: "Frutos cítricos com alto teor de sumo e aroma marcante, cultivados sob rigoroso controle fitossanitário.",
    specs: "Caixas de 10 kg"
  },
  {
    id: "abacate",
    name: "Abacate",
    category: "Frutas",
    image: "/Produtos/abacate.png",
    description: "Polpa cremosa de textura aveludada, rico em gorduras saudáveis e colhido no ponto exato de maturação.",
    specs: "Caixas alvéolo protetoras"
  }
];

export const services = [
  {
    id: "analise-solo",
    title: "Análise de Solos",
    image: "/servicos/analise-solo.jpg",
    description: "Avaliação detalhada das propriedades físicas e químicas do solo com laudo laboratorial, determinando exatamente as correções necessárias para maximizar o rendimento por hectare."
  },
  {
    id: "preparacao-solo",
    title: "Preparação de Solos",
    image: "/servicos/preparacao-solo.jpg",
    description: "Aração profunda, subsolagem e gradagem mecanizada com tratores de alta potência e operadores treinados, garantindo uma cama de semeadura perfeita."
  },
  {
    id: "sementeira",
    title: "Sementeira Mecanizada de Grãos",
    image: "/servicos/sementeira.jpg",
    description: "Distribuição milimétrica de sementes e adubação de base sincronizada, proporcionando estande uniforme e germinação vigorosa de cereais e leguminosas."
  },
  {
    id: "colheita",
    title: "Colheita Mecanizada",
    image: "/servicos/colheita.jpg",
    description: "Frotas de colheitadeiras modernas operando com velocidade calibrada, reduzindo perdas no campo e acelerando o acondicionamento dos grãos."
  },
  {
    id: "correcao-solo",
    title: "Correção de Solos",
    image: "/servicos/correcao-solo.jpg",
    description: "Distribuição uniforme de calcário dolomítico e gesso agrícola para neutralização do alumínio tóxico e reequilíbrio do pH dos solos angolanos."
  },
  {
    id: "defensivos",
    title: "Aplicação Controlada de Defensivos",
    image: "/servicos/defensivos.jpg",
    description: "Pulverização de precisão com bicos antideriva e respeito às normas de segurança ambiental, garantindo culturas protegidas e alimentos saudáveis."
  },
  {
    id: "irrigacao-gota",
    title: "Sistemas de Irrigação Gota-a-Gota",
    image: "/servicos/irrigacao-gota.jpg",
    description: "Projeto e instalação de linhas de irrigação localizada de alta eficiência, economizando até 60% de água e nutrientes direto na zona radicular."
  },
  {
    id: "irrigacao-aspersao",
    title: "Irrigação por Aspersão",
    image: "/servicos/irrigacao-aspersao.jpg",
    description: "Sistemas modulares com aspersores setoriais de amplo alcance que simulam a precipitação natural com excelente uniformidade de cobertura."
  },
  {
    id: "irrigacao-carretel",
    title: "Irrigação por Carretel",
    image: "/servicos/irrigacao-carretel.jpg",
    description: "Soluções versáteis de irrigação móvel para áreas de grande extensão, assegurando a produtividade do agronegócio mesmo nos meses mais secos."
  }
];

export const partners = [
  { name: "Alimenta Angola", logo: "/parceiros/AlimentaAngola.png", type: "Rede de Distribuição" },
  { name: "Maxi", logo: "/parceiros/maxi.png", type: "Supermercados" },
  { name: "AngoMart", logo: "/parceiros/AngoMart.png", type: "Hipermercados" },
  { name: "Shoprite", logo: "/parceiros/shoprite.png", type: "Grande Varejo" },
  { name: "Descontão", logo: "/parceiros/descontao.png", type: "Supermercados" },
  { name: "Kero", logo: "/parceiros/kero.png", type: "Hipermercados" },
  { name: "FresMart", logo: "/parceiros/fresMart.png", type: "Hortifrúti e Alimentos" },
  { name: "Kibabo", logo: "/parceiros/kibabo.png", type: "Supermercados" },
  { name: "Carrinho Comércio", logo: "/parceiros/Carrinho_Comercio.png", type: "Parceiro Estratégico" },
  { name: "PDAC", logo: "/parceiros/Logotipo_PDAC.png", type: "Desenvolvimento Agrícola" },
  { name: "Acelera Agro", logo: "/parceiros/aceleraAgro.png", type: "Inovação no Agronegócio" }
];

export const galleryImages = [
  { url: "/images/A0038.jpg", title: "Operação Agrícola no Campo", desc: "Preparação mecanizada e nivelamento de parcelas no Huambo" },
  { url: "/images/A0040.jpg", title: "Colheita de Hortícolas", desc: "Seleção rigorosa de repolho e produtos frescos" },
  { url: "/images/A0042.jpg", title: "Fazenda Victória", desc: "Vista panorâmica dos campos de cultivo e infraestrutura" },
  { url: "/images/A0046.jpg", title: "Projeto Pinduka em Ação", desc: "Equipa técnica em acompanhamento aos pequenos produtores" },
  { url: "/images/A0050.jpg", title: "Triagem e Beneficiamento", desc: "Acondicionamento para distribuição logística rápida" },
  { url: "/images/A0052.jpg", title: "Maquinaria e Irrigação", desc: "Equipamentos de alta tecnologia em funcionamento contínuo" },
  { url: "/images/A0054.jpg", title: "Campos de Cultivo Fértil", desc: "Cultura verde viçosa pronta para o escoamento" },
  { url: "/images/A0056.jpg", title: "Capacitação Comunitária", desc: "Formação técnica de famílias camponesas locais" }
];
