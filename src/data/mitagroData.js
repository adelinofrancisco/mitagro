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
  facebook: "https://www.facebook.com/share/1E9xmwWhQt/?mibextid=wwXIfr",
  instagram: "https://www.instagram.com/mita_gro?jplx=ZTN2OWtqeGExam1l&utm_source=qr",
  linkedin: "https://www.linkedin.com/company/mitagro/",
  addressLuanda: "Base Logística de Distribuição — Luanda, Angola",
  addressHuambo: "Base Logística de Beneficiamento Primário — Huambo, Angola",
  aboutText1: "A Mitagro é uma empresa de direito e capital angolano que nasce em 2014, com o objetivo de produzir, fomentar a produção agrícola e distribuir produtos nacionais em grande escala. Possui dois projetos que fornecem produtos à sua base logística de beneficiamento primário no Huambo, de onde são transportados à base logística em Luanda para beneficiamento final e distribuição aos clientes.",
  aboutText2: "Os dois projetos têm impactado diretamente na vida das comunidades rurais, integrando as populações no mercado de trabalho  e fomentando a produção sustentável através da entrega de insumos agrícolas.",
  stats: [
    { label: "Trabalhadores Diretos", value: "900", suffix: "" },
    { label: "Trabalhadores Eventuais", value: "3.000", suffix: "" },
    { label: "Famílias Beneficiadas", value: "4.050", suffix: "" },
    { label: "Agricultores Cadastrados (Blocos Compactos)", value: "510", suffix: "" },
    { label: "Área de Fomento Agrícola", value: "765", suffix: " ha" },
    { label: "Anos de Experiência e Inovação", value: "10", suffix: " anos" },
  ]
};

export const fazendaVictoria = {
  name: "Fazenda Victória",
  subtitle: "Pilar de Produção Agrícola e Capacitação Rural",
  logo: "/FAZENDA.png",
  image: "/SobreFVictoria.png",
  location: "Estrada Nacional 250, Comuna do Lunge, Município de Bailundo, Província do Huambo",
  coordinates: "-12.380766, 16.063124",
  borders: "Rios Tchitonga e Esfinge",
  logisticsAdvantage: "A 28 km da estação ferroviária do Cachiungo ligada ao Corredor do Lobito",
  description: "A Fazenda Victória está localizada estrategicamente no planalto central angolano. Todos os produtos cultivados cumprem rigorosos padrões de qualidade e abastecem grandes redes de supermercados em todo o território nacional. Funciona também como centro de ensaios agronómicos e plataforma de suporte técnico na zona dos Blocos Compactos.",
  pillars: [
    {
      title: "Produção Agrícola em Escala",
      desc: "Cultivo mecanizado em larga escala com técnicas avançadas de plantação e rotação de culturas.",
      icon: "Tractor"
    },
    {
      title: "Formação de Pequenos Agricultores",
      desc: "Capacitação técnica contínua em maneio sustentável, gestão do solo e produtividade.",
      icon: "GraduationCap"
    },
    {
      title: "Ensaios de Insumos",
      desc: "Campos de ensaios agronómicos para validação de sementes certificadas e corretivos.",
      icon: "FlaskConical"
    },
    {
      title: "Estágios Profissionais",
      desc: "Integração de jovens estudantes e técnicos angolanos na prática agrícola moderna.",
      icon: "Award"
    }
  ]
};

export const blocosCompactos = {
  name: "Blocos Compactos",
  subtitle: "Fomento Agrícola e Inclusão das Comunidades Camponesas",
  logo: "/blocos_compactos.png",
  startedYear: 2018,
  coverage: "Províncias do Huambo e Bié",
  description: "Iniciados em 2018, os Blocos Compactos constituem uma iniciativa de grande impacto socioeconómico que visa acelerar a produção de pequenos produtores rurais através do modelo de fomento em ciclo fechado.",
  highlights: [
    { label: "Produtores Cadastrados", value: "510 agricultores" },
    { label: "Área Bruta Integrada", value: "765 hectares" },
    { label: "Área Intensiva de Fomento", value: "120 hectares (80 produtores de hortícolas)" },
    { label: "Geração de Emprego Atual", value: "400 diretos e 1.300 indiretos" },
    { label: "Meta em Cruzeiro", value: "Até 3.000 empregos diretos" }
  ],
  workflow: [
    {
      step: "01",
      title: "Fornecimento de Insumos",
      desc: "Entrega de sementes selecionadas de alto rendimento, adubos e produtos fitofarmacêuticos aos produtores locais.",
      icon: "PackageCheck"
    },
    {
      step: "02",
      title: "Serviços de Mecanização",
      desc: "Preparação mecanizada dos solos e apoio operacional às parcelas para maior produtividade no campo.",
      icon: "UsersCheck"
    }
    ,
    {
      step: "03",
      title: "Apoio Técnico Especializado",
      desc: "Acompanhamento agronómico no campo desde a preparação da terra até ao ponto ideal de maturação.",
      icon: "Truck"
    }
    ,
    {
      step: "04",
      title: "Colheita Assistida",
      desc: "Operações de colheita mecanizada e manual com triagem na origem, minimizando desperdício.",
      icon: "Wheat"
    }
  ]
};

export const products = [
  {
    id: "repolho",
    name: "Repolho Verde",
    category: "Hortícolas",
    image: "/Produtos/repolho-verde.png",
    description: "Repolho fresco, compacto e de folhas consistentes, produzido com irrigação monitorizada no planalto.",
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
    id: "cenoura",
    name: "Cenoura",
    category: "Hortícolas",
    image: "/Produtos/cenoura.png",
    description: "Cenoura fresca, tenra e de coloração intensa, cultivada com irrigação controlada e calibrada para o retalho.",
    specs: "Sacos de 10 kg e 20 kg | Lavada e selecionada"
  },
  {
    id: "limao",
    name: "Limão Fresco",
    category: "Frutas",
    image: "/Produtos/limao.png",
    description: "Frutos cítricos com alto teor de sumo e aroma marcante, cultivados sob rigoroso controlo fitossanitário.",
    specs: "Caixas de 10 kg"
  },
  {
    id: "abacate",
    name: "Abacate",
    category: "Frutas",
    image: "/Produtos/abacate.png",
    description: "De polpa cremosa e textura aveludada, rico em gorduras saudáveis e colhido no ponto exato de maturação.",
    specs: "Caixas alvéolo protetoras"
  },
  {
    id: "ananas",
    name: "Ananás",
    category: "Frutas",
    image: "/Produtos/ananas.png",
    description: "Ananás doce e sumarento, cultivado em solo fértil e selecionado no ponto ideal de maturação.",
    specs: "Caixas selecionadas"
  }
];

export const services = [
  {
    id: "analise-solo",
    title: "Análise de Solos",
    image: "/servicos/analise-solo.jpg",
    description: "Avaliação detalhada das propriedades físicas e químicas do solo com relatório laboratorial, determinando exatamente as correções necessárias para maximizar o rendimento por hectare."
  },
  {
    id: "preparacao-solo",
    title: "Preparação de Solos",
    image: "/servicos/preparacao-solo.jpg",
    description: "Lavoura profunda, subsolagem e gradagem mecanizada com tratores de alta potência e operadores qualificados, garantindo um leito de sementeira perfeito."
  },
  {
    id: "sementeira",
    title: "Sementeira Mecanizada de Grãos",
    image: "/servicos/sementeira.jpg",
    description: "Distribuição milimétrica de sementes e adubação de base sincronizada, proporcionando povoamento uniforme e germinação vigorosa de cereais e leguminosas."
  },
  {
    id: "colheita",
    title: "Colheita Mecanizada",
    image: "/servicos/colheita.jpg",
    description: "Frotas de máquinas de colheita modernas a operar com velocidade calibrada, reduzindo perdas no campo e acelerando o acondicionamento dos grãos."
  },
  {
    id: "correcao-solo",
    title: "Correção de Solos",
    image: "/servicos/correcao-solo.jpg",
    description: "Distribuição uniforme de calcário dolomítico e gesso agrícola para neutralização do alumínio tóxico e reequilíbrio do pH dos solos angolanos."
  },
  {
    id: "defensivos",
    title: "Aplicação Controlada de Fitofármacos",
    image: "/servicos/defensivos.jpg",
    description: "Pulverização de precisão com bicos antideriva e cumprimento das normas de segurança ambiental, garantindo culturas protegidas e alimentos saudáveis."
  },
  {
    id: "irrigacao-gota",
    title: "Sistemas de Irrigação Gota-a-Gota",
    image: "/servicos/irrigacao-gota.jpg",
    description: "Projeto e instalação de linhas de irrigação localizada de alta eficiência, poupando até 60% de água e aplicando nutrientes diretamente na zona radicular."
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
  { name: "Shoprite", logo: "/parceiros/shoprite.png", type: "Grande Retalho" },
  { name: "Kibabo", logo: "/parceiros/kibabo.png", type: "Supermercados" },
  { name: "FresMart", logo: "/parceiros/fresMart.png", type: "Hortícolas e Frutas" },
  { name: "Alimenta Angola", logo: "/parceiros/AlimentaAngola.png", type: "Rede de Distribuição" },
  { name: "Maxi", logo: "/parceiros/maxi.png", type: "Supermercados" },
  { name: "AngoMart", logo: "/parceiros/AngoMart.png", type: "Hipermercados" },
  { name: "Kero", logo: "/parceiros/kero.png", type: "Hipermercados" },
  { name: "Descontão", logo: "/parceiros/descontao.png", type: "Supermercados" }
];

export const galleryImages = [
  { url: "/images/A0042.jpg", title: "Campos de Repolho Verde", desc: "Cultivo de repolho verde em larga escala no planalto do Huambo" },
  { url: "/galeria/cebola-colheita.jpg", title: "Colheita de Cebola", desc: "Parcelas produtivas de cebola preparadas para seleção e cura" },
  { url: "/galeria/batata-rena-colheita.jpg", title: "Colheita de Batata Rena", desc: "Batata rena fresca colhida diretamente do campo" },
  { url: "/galeria/limao-colheita.jpg", title: "Pomar de Limão Fresco", desc: "Frutos cítricos cultivados sob rigoroso acompanhamento agronómico" },
  { url: "/galeria/cenoura-colheita.jpg", title: "Colheita de Cenoura", desc: "Cenouras frescas selecionadas para o abastecimento comercial" },
  { url: "/galeria/abacate-colheita.jpg", title: "Cultivo de Abacate", desc: "Produção frutícola colhida no ponto ideal de maturação" },
  { url: "/galeria/batata-doce-colheita.jpg", title: "Colheita de Batata-doce", desc: "Raízes selecionadas em solos férteis do planalto central" },
  { url: "/images/A0050.jpg", title: "Equipa no Campo — Repolho", desc: "Produtores e equipa técnica durante a colheita de repolho" }
];
