import type { Locale } from "./config";

/**
 * Portuguese versions of the text stored in Sanity. Anything missing here is
 * shown in English, so new projects and reviews still appear on "/pt". When the
 * English text changes in Sanity, update the Portuguese here too.
 */
const projects: Record<string, { tagline: string; description: string }> = {
  "blnk-cloud": {
    tagline: "O back office para produtos financeiros modernos.",
    description: `Gerir um ledger financeiro implica, normalmente, criar ferramentas internas à sua volta: painéis, relatórios, faturação e alertas. A Blnk Cloud oferece às equipas essas ferramentas já prontas, sobre o ledger open source da Blnk.

Sou a product owner, com total responsabilidade pelo produto, do planeamento ao lançamento e além dele. Isso inclui a implementação de instâncias, a reconciliação, a faturação baseada na utilização com limites de gastos, o modo claro e muito mais.

Uma das maiores coisas que construí foi a biblioteca de aplicações, que permite às equipas expandir a Cloud com as suas próprias ferramentas. Podem registar uma aplicação, instalá-la numa instância do ledger e abri-la sem sair do painel. Inclui instalação e desinstalação, controlos exclusivos para administradores, verificação por palavra-passe e 2FA, registos de auditoria, aplicações afixadas para toda a organização e mais.

A parte mais difícil foi o Insights, onde as equipas consultam os dados do ledger com SQL e apresentam os resultados em gráficos. Redesenhei-o com preenchimento automático de colunas e verificação de erros durante a escrita. Também reconstruí a tabela de eventos para desenhar apenas as linhas visíveis, permitindo-lhe apresentar até 5000.`,
  },
  "blnk-maps": {
    tagline: "Mapeie o seu dinheiro antes de escrever o código.",
    description: `É difícil explicar movimentos de dinheiro em documentos. O Blnk Maps permite às equipas desenhar como os fundos circulam num produto e simular tudo antes de escreverem código.

Como product owner, liderei o redesign que integrou o Maps no design system da Blnk Cloud. Acrescentei notas adesivas, nomes dos fluxos na própria tela, modos separados de seleção e de mão, painéis redimensionáveis e atalhos de teclado visíveis, e reformulei a vista de simulação.

O desafio foi mudar o comportamento de toda a tela sem estragar os mapas já incorporados na documentação da Blnk.`,
  },
  madina: {
    tagline: "Compre com inteligência, compre de tudo",
    description:
      "A Madina é o destino único para todas as suas compras, combinando a conveniência de um supermercado online com um marketplace diversificado. Com a loja própria da Madina e uma rede de retalhistas parceiros, oferecemos uma grande variedade de produtos para que encontre tudo o que precisa num só lugar. Quer procure mercearia, artigos essenciais para a casa ou produtos especializados, a Madina põe as melhores lojas ao seu alcance, com qualidade, variedade e facilidade em cada encomenda.",
  },
  betacare: {
    tagline: "Cuidados de saúde de qualidade, a qualquer hora e em qualquer lugar",
    description:
      "A BetaCare é um hospital virtual, disponível 24 horas por dia, 7 dias por semana, que oferece cuidados de saúde acessíveis e de qualidade. Ajuda pessoas de todo o mundo a contactar médicos, farmácias, laboratórios, hospitais e outros serviços de saúde de forma simples e cómoda.",
  },
  guaba: {
    tagline: "Onde a criatividade encontra a tecnologia.",
    description:
      "A Guaba é uma agência portuguesa de tecnologia criativa, especializada em experiências 3D interativas, design de produto, copywriting e branding. Ao unir inovação e storytelling, a Guaba cria experiências digitais imersivas que valorizam as marcas e cativam o público.",
  },
  "spaces-interior-marketplace": {
    tagline: "Valorize o seu espaço, sem esforço.",
    description:
      "O Spaces Interior Marketplace é uma plataforma inovadora de comércio eletrónico com produtos de interiores de alta qualidade. A plataforma também permite que os vendedores ofereçam os seus próprios produtos, dando aos clientes uma grande variedade de escolhas e opções acessíveis.",
  },
  betaplay: {
    tagline: "Jogue, ganhe, repita!",
    description:
      "A BetaPlay é uma plataforma de jogos e bilhetes com uma variedade de jogos divertidos e com prémios, incluindo jogos de rádio, trivia, lotaria, roleta da sorte, loto de números da sorte e muito mais. Quer esteja a testar os seus conhecimentos, a tentar a sorte ou a girar a roleta por grandes prémios, a BetaPlay oferece uma experiência envolvente com várias formas de ganhar. Com uma interface fácil de usar e uma compra de bilhetes simples, os jogadores têm entretenimento sem fim e prémios emocionantes, tudo num só lugar!",
  },
};

// Written as fields rather than job titles, which are gendered in Portuguese.
const roles: Record<string, string> = {
  "Software Engineer": "Engenharia de Software",
  "Product Designer": "Design de Produto",
  "Front End Dev": "Desenvolvimento front-end",
  "Software Engineer, product owner": "Engenharia de Software, product owner",
};

/** Keyed by the reviewer's full name */
const reviews: Record<string, string> = {
  "Titobiloluwa Ligali":
    "Trabalhar contigo tem sido uma ótima experiência. És uma colega de equipa excecional: sempre prestável, proativa e focada em soluções. A tua comunicação é clara e contribuis de forma consistente para o sucesso da equipa. Contigo, colaborar é fácil e agradável.",
  "Alebiosu Gbolahan":
    "Trabalhar com a Remi tem sido um verdadeiro prazer. Como programadora front-end, é rápida, fiável e muito competente. A sua capacidade de tomar a iniciativa distingue-a: não se limita a concluir tarefas, procura ativamente formas de melhorar o projeto. Entrega sempre trabalho de grande qualidade dentro do prazo.",
  "Adeoye Victoria":
    "É atenta aos detalhes, excelente a resolver problemas e é muito fácil colaborar com ela. Qualquer equipa teria sorte em tê-la!",
  "Okikiola Osunronbi":
    "A Oluremi não é apenas uma programadora competente, é também uma colega de equipa fantástica. Resolve problemas complexos com facilidade, traz clareza aos projetos e está sempre disposta a partilhar o que sabe. Fiável, proativa e ótima para trabalhar em conjunto: não hesitaria em voltar a colaborar com ela!",
};

const translateRole = <T extends string | null>(role: T) =>
  (role && roles[role.trim()]) || role;

export const localizeProject = <
  T extends { tagline: string | null; description: string; role: string | null },
>(
  project: T,
  slug: string,
  locale: Locale,
): T =>
  locale === "en"
    ? project
    : { ...project, ...projects[slug], role: translateRole(project.role) };

export const localizeReview = <
  T extends { fullName: string; Role: string; review: string },
>(
  review: T,
  locale: Locale,
): T & { isTranslated: boolean } => {
  const translation =
    locale === "en" ? undefined : reviews[review.fullName.trim()];
  return {
    ...review,
    Role: locale === "en" ? review.Role : translateRole(review.Role),
    review: translation ?? review.review,
    isTranslated: Boolean(translation),
  };
};
