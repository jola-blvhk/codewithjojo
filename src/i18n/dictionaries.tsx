import type { ReactNode } from "react";
import type { Locale } from "./config";

interface Dictionary {
  meta: {
    title: string;
    description: string;
    aboutTitle: string;
    aboutDescription: string;
  };
  nav: { work: string; about: string; resume: string };
  switchTheme: string;
  chooseLanguage: string;
  sendMail: string;
  rights: string;
  hero: {
    availability: string;
    greeting: string;
    article: string;
    job: string;
    intro: string;
  };
  /** Quick facts on the homepage */
  snapshot: { title: string; text: string }[];
  work: {
    metaTitle: string;
    title: string;
    intro: string;
    featured: string;
    seeAll: string;
  };
  /** Labels for the "Subcategory" values set in the Sanity studio */
  industries: Record<string, string>;
  skills: string;
  reviews: {
    title: ReactNode;
    byline: (role: string, company: string) => string;
    translated: string | null;
  };
  project: { role: string; view: string; code: string };
  notFound: {
    metaTitle: string;
    title: ReactNode;
    message: string;
    action: string;
  };
  about: {
    paragraphs: ReactNode[];
    strengthsTitle: string;
    strengths: string[];
    hobbies: ReactNode;
    resume: string;
  };
}

const en: Dictionary = {
  meta: {
    title: "Oluremi Bello | Software Engineer",
    description:
      "I turn ideas into products people can rely on. Right now, that’s Blnk Cloud and Blnk Maps. Come see my work, what I care about and what I’m up to.",
    aboutTitle: "About me | Oluremi Bello",
    aboutDescription:
      "Software engineer, product owner and fantasy book lover. Here’s what I’m building at Blnk, how I like to work and what I’m into.",
  },
  nav: { work: "Work", about: "About me", resume: "Resume" },
  switchTheme: "Switch between light and dark mode",
  chooseLanguage: "Choose language",
  sendMail: "Send a mail",
  rights: "All rights reserved. – Designed by Ojuolape Bello",
  hero: {
    availability: "Open to work",
    greeting: "Hi, I’m Oluremi!",
    article: "a",
    job: "Software Engineer",
    intro:
      "Welcome to my corner of the internet! I love turning ideas into products people can rely on, and following them from the first sketch to long after launch. Have a look around: here’s what I build, what I’m into, and what I’m up to now.",
  },
  snapshot: [
    {
      title: "Right now",
      text: "I’m the product owner of Blnk Cloud and Blnk Maps, which help teams run and design how money moves.",
    },
    {
      title: "What I care about",
      text: "Owning a product fully, making complex tools simple to use, and getting every detail to feel just right.",
    },
    {
      title: "Off the clock",
      text: "You’ll find me deep in a fantasy book. If you want one to start with, try the “Throne of Glass” series.",
    },
  ],
  work: {
    metaTitle: "Work | Oluremi Bello",
    title: "Work",
    intro:
      "Products and projects I’ve helped bring to life, across fintech, health, e-commerce, games and more.",
    featured: "Featured work",
    seeAll: "See all work",
  },
  industries: {
    fintech: "Fintech",
    health: "Health",
    games: "Games",
    "e-commerce": "E-commerce",
    "news-feed": "News",
    portfolio: "Design studio",
  },
  skills: "Skills and Technology",
  reviews: {
    title: (
      <>
        See what <span className="text-pink-100">others</span> are saying
      </>
    ),
    byline: (role, company) => `${role} at ${company}`,
    translated: null,
  },
  project: { role: "Role", view: "View project", code: "View codebase" },
  notFound: {
    metaTitle: "Page not found | Oluremi Bello",
    title: (
      <>
        Page <span className="text-pink-100">not found</span>
      </>
    ),
    message: "This page doesn’t exist, or it may have moved.",
    action: "Back to the homepage",
  },
  about: {
    paragraphs: [
      <>
        I’m a software engineer who loves{" "}
        <strong>owning a product from start to finish</strong>: understanding
        the problem, shaping the solution, building it, launching it and making
        it better once people use it.
      </>,
      <>
        At <strong>Blnk Finance</strong>, I’m the product owner of{" "}
        <strong>Blnk Cloud</strong> and <strong>Blnk Maps</strong>. Blnk builds
        an open-source ledger for financial products. Cloud gives teams the
        tools to run it, and Maps lets them design how money moves before they
        write any code.
      </>,
      <>
        Day to day, I use tools like{" "}
        <strong>Go, PostgreSQL, Redis, TypeScript, React and Next.js</strong>.
        My projects also span health, e-commerce, games and more, and I bring
        the same care to all of them: every detail should feel just right 😊
      </>,
    ],
    strengthsTitle: "What I Bring to the Table:",
    strengths: [
      "Full product ownership, from idea to launch",
      "Reliable systems, from database to interface",
      "Complex tools made simple to use",
      "Clean, maintainable code",
    ],
    hobbies: (
      <>
        When I’m not coding, you’ll find me immersed in fantasy books, exploring
        new worlds and epic adventures.{" "}
        <em>
          I highly recommend the &quot;Throne of Glass&quot; series by Sarah J.
          Maas!
        </em>
      </>
    ),
    resume: "View Resume",
  },
};

const pt: Dictionary = {
  meta: {
    title: "Oluremi Bello | Engenheira de Software",
    description:
      "Transformo ideias em produtos em que as pessoas podem confiar. Neste momento, a Blnk Cloud e o Blnk Maps. Venha ver o meu trabalho e o que ando a fazer.",
    aboutTitle: "Sobre mim | Oluremi Bello",
    aboutDescription:
      "Engenheira de software, product owner e fã de livros de fantasia. Saiba o que estou a criar na Blnk, como trabalho e do que gosto.",
  },
  nav: { work: "Trabalho", about: "Sobre mim", resume: "Currículo" },
  switchTheme: "Alternar entre o modo claro e o modo escuro",
  chooseLanguage: "Escolher idioma",
  sendMail: "Enviar e-mail",
  rights: "Todos os direitos reservados. – Design de Ojuolape Bello",
  hero: {
    availability: "Disponível para trabalhar",
    greeting: "Sou a Oluremi!",
    article: "",
    job: "Engenheira de Software",
    intro:
      "Boas-vindas ao meu cantinho na internet! Adoro transformar ideias em produtos em que as pessoas podem confiar e acompanhá-los desde o primeiro esboço até muito depois do lançamento. Dê uma vista de olhos: aqui está o que construo, do que gosto e o que ando a fazer agora.",
  },
  snapshot: [
    {
      title: "Neste momento",
      text: "Sou product owner da Blnk Cloud e do Blnk Maps, que ajudam as equipas a gerir e a desenhar a forma como o dinheiro circula.",
    },
    {
      title: "O que é importante para mim",
      text: "Assumir total responsabilidade por um produto, tornar simples as ferramentas complexas e acertar em cada detalhe.",
    },
    {
      title: "Nos tempos livres",
      text: "Estou quase sempre mergulhada num livro de fantasia. Se quiser começar por algum, experimente a série «Throne of Glass».",
    },
  ],
  work: {
    metaTitle: "Trabalho | Oluremi Bello",
    title: "Trabalho",
    intro:
      "Produtos e projetos que ajudei a criar, nas áreas de fintech, saúde, comércio eletrónico, jogos e muito mais.",
    featured: "Trabalho em destaque",
    seeAll: "Ver todo o trabalho",
  },
  industries: {
    fintech: "Fintech",
    health: "Saúde",
    games: "Jogos",
    "e-commerce": "Comércio eletrónico",
    "news-feed": "Notícias",
    portfolio: "Estúdio de design",
  },
  skills: "Competências e Tecnologias",
  reviews: {
    title: (
      <>
        Veja o que <span className="text-pink-100">outros</span> dizem
      </>
    ),
    byline: (role, company) => `${role}, ${company}`,
    translated: "Traduzido do inglês",
  },
  project: { role: "Função", view: "Ver projeto", code: "Ver código" },
  notFound: {
    metaTitle: "Página não encontrada | Oluremi Bello",
    title: (
      <>
        Página <span className="text-pink-100">não encontrada</span>
      </>
    ),
    message: "Esta página não existe ou pode ter mudado de endereço.",
    action: "Voltar à página inicial",
  },
  about: {
    paragraphs: [
      <>
        Sou engenheira de software e adoro{" "}
        <strong>acompanhar um produto do início ao fim</strong>: compreender o
        problema, definir a solução, construí-la, lançá-la e continuar a
        melhorá-la quando as pessoas começam a usá-la.
      </>,
      <>
        Na <strong>Blnk Finance</strong>, sou product owner da{" "}
        <strong>Blnk Cloud</strong> e do <strong>Blnk Maps</strong>. A Blnk
        desenvolve um ledger open source para produtos financeiros. A Cloud dá
        às equipas as ferramentas para o gerir, e o Maps permite-lhes desenhar
        como o dinheiro circula antes de escreverem qualquer código.
      </>,
      <>
        No dia a dia, uso ferramentas como{" "}
        <strong>Go, PostgreSQL, Redis, TypeScript, React e Next.js</strong>. Os
        meus projetos abrangem também saúde, comércio eletrónico, jogos e muito
        mais, e dedico o mesmo cuidado a todos: cada detalhe deve ficar no ponto
        certo 😊
      </>,
    ],
    strengthsTitle: "O que tenho para oferecer:",
    strengths: [
      "Responsabilidade total pelo produto, da ideia ao lançamento",
      "Sistemas fiáveis, da base de dados à interface",
      "Ferramentas complexas, simples de usar",
      "Código limpo e fácil de manter",
    ],
    hobbies: (
      <>
        Quando não estou a programar, estou mergulhada em livros de fantasia, a
        explorar novos mundos e aventuras épicas.{" "}
        <em>
          Recomendo vivamente a série «Throne of Glass», de Sarah J. Maas!
        </em>
      </>
    ),
    resume: "Ver currículo",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, pt };
