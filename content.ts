// Conteúdo central do site — apenas informações confirmadas pelo cliente.
// Itens pendentes de confirmação são marcados com "[A PREENCHER]".

export const brand = {
  name: "VizproTV",
  tagline: "Sua marca, sempre visível",
  city: "Araxá, MG",
  whatsappDisplay: "+55 34 99823-8902",
  whatsappLink: "https://wa.me/5534998238902",
  instagramHandle: "@vizprotvindoor",
  instagramLink: "https://instagram.com/vizprotvindoor",
  email: "vizprotv@gmail.com",
  domain: "vizprotv.com.br",
}

export const navLinks = [
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "TV Indoor", href: "#tv-indoor" },
  { label: "Produção", href: "#producao" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Contato", href: "#contato" },
]

export const hero = {
  eyebrow: "Publicidade indoor + produção audiovisual",
  headlineLines: ["Sua marca,", "sempre visível."],
  description:
    "A VizproTV leva a sua marca para telas verticais instaladas em estabelecimentos parceiros de Araxá e produz os vídeos que rodam nelas — e em qualquer outra tela que sua empresa precisar.",
  ctaPrimary: { label: "Falar no WhatsApp", href: brand.whatsappLink },
  ctaSecondary: { label: "Conhecer os serviços", href: "#servicos" },
}

export const sobre = {
  heading: "Duas frentes, uma só empresa",
  paragraphs: [
    "A VizproTV é uma empresa de Araxá-MG especializada em publicidade indoor e produção audiovisual para negócios de pequeno, médio e grande porte.",
    "Em vez de contratar uma empresa para instalar telas e outra para produzir os vídeos que rodam nelas, a VizproTV cuida das duas pontas: a tela no estabelecimento certo e o conteúdo que faz essa tela valer a pena.",
    "O atendimento é 100% online — do primeiro contato à aprovação do vídeo, tudo acontece pelo WhatsApp, sem burocracia.",
  ],
}

export const servicePillars = [
  {
    id: "tv-indoor",
    title: "TV Indoor",
    description:
      "Telas verticais instaladas em estabelecimentos parceiros, exibindo a sua marca para quem já está ali — em pé, sentado, esperando.",
    href: "#tv-indoor",
  },
  {
    id: "producao",
    title: "Produção Audiovisual",
    description:
      "Vídeos comerciais e conteúdo de marketing, roteirizados e editados para rodar nas telas da VizproTV, nas redes sociais e em qualquer campanha da sua empresa.",
    href: "#producao",
  },
]

export const tvIndoor = {
  heading: "Telas verticais, do jeito que as pessoas já olham",
  intro:
    "A maioria dos painéis de publicidade indoor no Brasil ainda é horizontal — pensada para a TV da sala, não para como as pessoas consomem conteúdo hoje. As telas da VizproTV são verticais, no mesmo formato de um celular.",
  differentialHeading: "Por que isso importa",
  differentialText:
    "Reels, Stories e vídeos curtos já educaram o olhar do público para o formato vertical. Uma tela vertical não compete com o ambiente — ela se parece com algo que a pessoa já está acostumada a prestar atenção, mesmo estando parada na parede.",
  howItWorks: [
    {
      title: "Produção do conteúdo",
      text: "O vídeo da sua marca é roteirizado e editado já no formato vertical, pensado para a tela em que vai rodar.",
    },
    {
      title: "Instalação no parceiro certo",
      text: "A tela é instalada em um estabelecimento parceiro de Araxá com o público que faz sentido para o seu negócio.",
    },
    {
      title: "Exibição em rotação",
      text: "O conteúdo entra na programação da tela e fica visível durante todo o tempo de funcionamento do local.",
    },
  ],
  sectorsHeading: "Onde as telas estão hoje",
  sectorsText:
    "Atualmente em funcionamento em academias, farmácia, lanchonetes e barbearia de Araxá — locais de espera e permanência, onde o público tem tempo de olhar para a tela.",
  sectors: ["Academias", "Farmácia", "Lanchonetes", "Barbearia"],
  benefits: [
    "Audiência cativa: a pessoa já está no local, parada ou esperando.",
    "Formato vertical, mais próximo do que o público já está acostumado a consumir.",
    "Conteúdo adaptável por campanha, promoção ou época do ano.",
  ],
}

export const producao = {
  heading: "Produção audiovisual para todo tipo de negócio",
  intro:
    "Além do conteúdo que roda nas telas da VizproTV, a equipe produz vídeos comerciais para empresas, lojas e profissionais autônomos que querem se comunicar melhor — em redes sociais, site ou campanhas pagas.",
  offerings: [
    {
      title: "Vídeos institucionais",
      text: "Apresentação da empresa, dos serviços e da equipe para quem ainda não conhece a marca.",
    },
    {
      title: "Conteúdo para redes sociais",
      text: "Vídeos no formato vertical, prontos para Instagram, TikTok e para as telas de TV Indoor.",
    },
    {
      title: "Vídeos de produto e serviço",
      text: "Peças focadas em converter quem já está considerando comprar ou contratar.",
    },
  ],
  imageCredit: {
    photographer: "Jakub Żerdzicki",
    source: "Unsplash",
    sourceUrl:
      "https://unsplash.com/photos/filmmakers-desk-with-camera-lenses-and-monitors-_XaZCGUFXeE",
  },
}

export const portfolioPlaceholder = {
  heading: "Portfólio",
  intro:
    "A VizproTV já tem trabalhos reais em produção — essa seção será atualizada assim que o material for recebido. Por enquanto, veja o formato em que cada peça será exibida.",
  items: Array.from({ length: 4 }).map((_, i) => ({
    id: `placeholder-${i + 1}`,
    label: "[A PREENCHER]",
  })),
}

export const whyChoose = {
  heading: "Por que escolher a VizproTV",
  reasons: [
    {
      title: "Formato vertical, estilo celular",
      text: "Um jeito diferente de ocupar uma tela — mais parecido com o conteúdo que o público já presta atenção.",
      icon: "smartphone",
    },
    {
      title: "Tela e vídeo sob o mesmo teto",
      text: "Nada de contratar fornecedores separados: a VizproTV instala a tela e produz o conteúdo que roda nela.",
      icon: "layers",
    },
    {
      title: "Atendimento 100% online",
      text: "Do orçamento à aprovação do vídeo, tudo resolvido pelo WhatsApp — sem precisar sair da sua empresa.",
      icon: "message-circle",
    },
    {
      title: "Atuação local, em Araxá",
      text: "Conhecimento dos estabelecimentos e do público da cidade na hora de indicar onde a sua marca deve aparecer.",
      icon: "map-pin",
    },
  ],
}

export const contato = {
  heading: "Vamos colocar sua marca na tela?",
  description:
    "Fale agora pelo WhatsApp e explique o que você precisa — TV Indoor, um vídeo comercial ou os dois. A resposta é rápida e sem compromisso.",
}
