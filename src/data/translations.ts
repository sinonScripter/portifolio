import { button } from "framer-motion/client";

export type Language = "pt" | "en";

export const translations = {
  pt: {
    header: {
      home: "Home",
      about: "About",
      resume: "Resume",
      switchToLangLabel: "Switch website to English",
      toggleButtonText: "EN",
    },
    home: {
      heroGreeting: "Oi, eu sou o Leo, ",
      heroHighlight: "Desenvolvedor Front-end",
      heroRest: "apaixonado por animação e UX / UI",
      heroSubtitle:
        "Eu projeto e construo interfaces focadas em clareza, desempenho e interação centrada no ser humano.",
      heroMediaAlt: "Animação visual",
      projects: {
        vyver: {
          title: "MedGrupo",
          meta: "MedGrupo · Private · 2025",
          description:
            "Desenvolvimento de funcionalidades e interfaces com Angular, TypeScript e NgRx. Integração com APIs REST e manutenção da plataforma Medsoft.",
          },
        porto: {
          title: "Porto APP",
          meta: "Porto Seguro · Private · 2023",
          description:
            "Atuei no sistema interno Toaki Web, resolvendo chamados técnicos e implementando melhorias e novas funcionalidades para suporte operacional.",
            button: "Ver projeto",    
        },
        anb: {
          title: "ANB Club",
          meta: "ANB · Private · 2024",
          description:
            "Refatorei todo o frontend do site, reorganizando a base de código e melhorando performance, manutenção e consistência visual da aplicação.",
        },
        scooby: {
          title: "Scooby Doo Cadê Você",
          meta: "Projeto Voluntário · Concept · 2024",
          description:
            "Projeto voluntário criado para ajudar vítimas do Rio Grande do Sul a localizar e reencontrar seus animais perdidos após as enchentes.",
        },
        medgrupo: {
          title: "MedGrupo",
          meta: "MedGrupo · Private · 2025/2026",
          description:
            "Desenvolvimento e evolução do MedSoft, plataforma educacional para residência médica, com Angular, TypeScript e NgRx.",
        },
      },
    },
    about: {
      eyebrow: "Sobre mim",
      titlePrefix: "Conheça mais ",
      titleHighlight: "sobre Leonardo",
      paragraphs: [
        "Sou Frontend Engineer com foco em construir interfaces claras, performáticas e centradas no usuário. Atuo há alguns anos desenvolvendo produtos digitais para empresas e projetos de impacto real, sempre buscando equilíbrio entre qualidade técnica e experiência.",
        "Ao longo da minha trajetória, trabalhei em projetos mobile e web, desde sistemas internos até aplicações usadas por milhares de pessoas. Acredito que escrever código é também resolver problemas humanos — entender o contexto, simplificar fluxos e tomar decisões conscientes.",
        "Gosto de ambientes colaborativos, aprendizado contínuo e desafios que exigem pensamento crítico. Curiosidade e responsabilidade são o que guiam meu trabalho diariamente.",
      ],
      imageAlt: "Leonardo trabalhando",
    },
    vyverCase: {
      lead: "Plataforma mobile criada para facilitar a experiência de pessoas em baladas, permitindo compra de ingressos, bebidas e interações sociais diretamente pelo aplicativo.",
      info: {
        deliverablesTitle: "Entregáveis",
        deliverables: ["Frontend Mobile", "Interfaces"],
        toolsTitle: "Ferramentas",
        tools: ["React Native", "TypeScript"],
        statusTitle: "Status",
        status: ["Em produção", "App Store & Play Store"],
        teamTitle: "Equipe",
        team: ["1 Dev Frontend", "1 Dev Sênior"],
      },
      sections: [
        {
          title: "Desafio",
          text: "Antes da Vyver, pedidos de bebidas e controle de acesso em baladas geravam filas intermináveis e tumulto. O desafio era criar uma experiência clara, rápida e acessível, mesmo para usuários com pouca familiaridade com tecnologia.",
        },
        {
          title: "Contexto do projeto",
          text: "A Vyver é uma plataforma mobile voltada ao público jovem, permitindo a compra e transferência de ingressos, pedidos de bebidas pelo app e um sistema de conexão social baseado em popularidade dentro das baladas.",
        },
        {
          title: "Meu papel",
          text: "Atuei como desenvolvedor responsável por 100% do frontend da aplicação. Minha atuação foi focada na implementação fiel das interfaces, criação de fluxos claros e atenção à experiência do usuário.",
        },
        {
          title: "Aprendizados",
          text: "Este foi um dos meus primeiros projetos reais em uma empresa. Aprendi que entender o problema e planejar o desenvolvimento é tão importante quanto o código. Mesmo com o projeto atrasado, ficou claro que sair codando sem estratégia compromete a experiência, a escalabilidade e o foco da equipe.",
        },
      ],
    },
    scoobyCase: {
      title: "Scooby Cadê Você",
      description:
        "Site criado durante as enchentes no Rio Grande do Sul com o objetivo de ajudar pessoas a reencontrarem seus animais perdidos em um momento de extrema urgência.",
      meta: ["Frontend Engineering", "Projeto Voluntário", "React · TypeScript", "2024"],
      info: [
        {
          title: "Contexto",
          lines: ["Enchentes no RS", "Projeto voluntário"],
        },
        {
          title: "Público",
          lines: ["Vítimas das enchentes", "Protetores e abrigos"],
        },
        {
          title: "Meu papel",
          lines: ["Frontend Engineer", "Responsável por 100% do front-end"],
        },
        {
          title: "Impacto",
          lines: ["+100 mil usuários", "+76 mil animais encontrados"],
        },
      ],
      sections: [
        {
          title: "Contexto",
          paragraphs: [
            "Durante as enchentes no Rio Grande do Sul, milhares de famílias foram afetadas e muitos animais acabaram se perdendo. As informações sobre animais desaparecidos estavam espalhadas em redes sociais, imagens e mensagens sem padrão, dificultando qualquer tentativa de reencontro.",
            "O Scooby Cadê Você surgiu como uma iniciativa voluntária de um grupo de desenvolvedores com o objetivo de criar uma solução simples, rápida e acessível para centralizar essas informações.",
          ],
        },
        {
          title: "O problema",
          paragraphs: [
            "O principal desafio era criar uma plataforma que pudesse ser utilizada por pessoas em situação emocional delicada, muitas delas com pouca ou nenhuma familiaridade com tecnologia.",
            "Além disso, o fator tempo era crítico. Cada segundo importava para que animais fossem reencontrados o mais rápido possível.",
          ],
        },
        {
          title: "A solução",
          paragraphs: [
            "A plataforma permitia que usuários cadastrassem animais perdidos ou encontrados, inserindo informações detalhadas como nome, idade, cor, raça, peso e características visuais, além do upload de imagens.",
            "O sistema realizava uma varredura no banco de dados para identificar se aquele animal já havia sido registrado anteriormente, facilitando o processo de identificação e reencontro.",
          ],
        },
        {
          title: "Meu papel",
          paragraphs: [
            "Trabalhei em uma equipe de 9 desenvolvedores e fui responsável por 100% do frontend da aplicação, desenvolvendo todas as interfaces e fluxos do sistema.",
            "Meu foco foi garantir uma experiência simples, clara e acessível, priorizando a usabilidade em um momento de alta pressão emocional.",
          ],
        },
        {
          title: "Desafios",
          paragraphs: [
            "O maior desafio foi pensar uma UX extremamente simples para pessoas que nunca haviam utilizado um sistema digital, garantindo que qualquer pessoa conseguisse cadastrar ou buscar um animal sem dificuldades.",
            "Outro ponto crítico foi a tomada de decisões rápidas, já que o sistema estava sendo utilizado enquanto ainda evoluía.",
          ],
        },
        {
          title: "Tecnologias",
          paragraphs: [
            "React, TypeScript, Radix Primitives, shadcn/ui, TanStack React Query, Axios, React Hook Form, Zod, Lucide React, Tailwind CSS e React Router DOM.",
          ],
        },
        {
          title: "Resultado",
          paragraphs: [
            "O projeto teve um impacto real e significativo. Aproximadamente 100 mil pessoas utilizaram a plataforma e mais de 76 mil animais foram reencontrados.",
          ],
        },
        {
          title: "Aprendizados",
          paragraphs: [
            "Esse projeto reforçou a importância da empatia, responsabilidade, simplicidade e impacto real do código. Aprendi que, em situações críticas, decisões rápidas e foco no problema certo fazem toda a diferença.",
          ],
        },
      ],
    },
    medgrupoCase: {
      title: "MedSoft — Plataforma Educacional",
      description:
        "Case sobre minha atuação no MedSoft, plataforma educacional do MedGrupo voltada à preparação de médicos para provas de residência, com foco em evolução de produto, integrações e agilidade no atendimento às demandas do dia a dia.",
      meta: ["Frontend Engineering", "MedGrupo/Falife", "Angular · TypeScript", "2025/2026"],
      info: [
        {
          title: "Contexto",
          lines: ["MedSoft / MedGrupo", "Plataforma educacional"],
        },
        {
          title: "Meu papel",
          lines: ["Front-end Developer Pleno", "Team Charizard"],
        },
        {
          title: "Stack",
          lines: ["Angular, TypeScript, NgRx", "AWS · REST APIs"],
        },
        {
          title: "Impacto",
          lines: ["Agilidade para professores", "Operação de conteúdo facilitada"],
        },
      ],
      sections: [
        {
          title: "Contexto",
          paragraphs: [
            "O MedSoft é uma plataforma educacional do MedGrupo desenvolvida para apoiar médicos recém-formados na preparação para provas de residência médica. O produto reúne cursos e simulados em um ambiente digital que evolui continuamente.",
            "A plataforma é composta por diferentes módulos, incluindo o ambiente administrativo (Admin) e o MedSoft, o que exige integrações consistentes e atenção ao funcionamento do fluxo como um todo.",
          ],
        },
        {
          title: "O problema",
          paragraphs: [
            "O desafio era evoluir uma plataforma já existente sem perder consistência entre módulos, entregando novas funcionalidades e correções com rapidez e qualidade.",
            "Também havia demandas operacionais urgentes, como atualizações de conteúdo e ajustes necessários para que professores e alunos tivessem a experiência correta no momento certo.",
          ],
        },
        {
          title: "A solução",
          paragraphs: [
            "Desenvolvi a Tela de Ícones, funcionalidade que integra o ambiente administrativo (Admin) ao MedSoft, facilitando a gestão e o uso de ícones na plataforma.",
            "Também atuei na atualização de fotos e informações de professores na AWS, refletindo as mudanças em tempo real na plataforma e garantindo que o conteúdo exibido estivesse sempre atualizado.",
          ],
        },
        {
          title: "Meu papel",
          paragraphs: [
            "Atuei como Front-end Developer Pleno no Team Charizard, desenvolvendo e mantendo funcionalidades com Angular, TypeScript e NgRx, além de integrar o front-end com APIs REST.",
            "Trabalhei em colaboração com QA e desenvolvedores back-end, acompanhando demandas pelo Kanbanize e comunicação pelo Slack, com foco em resolver problemas com rapidez e clareza para o time e para os professores.",
          ],
        },
        {
          title: "Desafios",
          paragraphs: [
            "Um dos principais desafios foi lidar com demandas urgentes mantendo a qualidade das entregas, especialmente em períodos críticos da operação da plataforma.",
            "Em dias de simulado, era comum ficar acordado até por volta da meia-noite para testar e validar os simulados assim que o banco virava, garantindo que tudo estivesse funcionando corretamente para os alunos.",
          ],
        },
        {
          title: "Tecnologias",
          paragraphs: [
            "Angular, TypeScript, NgRx, REST APIs, AWS, Git, Git Flow, Kanbanize e Slack.",
          ],
        },
        {
          title: "Resultado",
          paragraphs: [
            "As entregas trouxeram mais agilidade para a operação do conteúdo. A Tela de Ícones facilitou a criação de novos cursos e a atualização de fotos, tornando esse fluxo muito mais simples no dia a dia.",
            "Passei a receber elogios recorrentes dos professores pela rapidez no atendimento e pela facilidade que as melhorias trouxeram, o que virou uma rotina de agradecimento pelo suporte e pelas entregas.",
          ],
        },
        {
          title: "Aprendizados",
          paragraphs: [
            "Esse trabalho reforçou a importância de ownership: acompanhar a entrega até o fim, especialmente em momentos críticos como a virada dos simulados.",
            "Também fortaleceu minha comunicação com quem usa o produto e meu cuidado em equilibrar velocidade, qualidade e confiabilidade em uma plataforma que impacta diretamente estudantes e professores.",
          ],
        },
      ],
    },
    footer: {
      heading: "Que bom te ver por aqui!",
      desktopHint: "Este site é melhor visualizado em um computador.",
      copy: "Feito com amor © 2026 Leonardo Moreno",
      copyChristmas: "Feito com amor 🎄 © 2026 Leonardo Moreno",
    },
    leetcode: {
      eyebrow: "Diário de Humildade · LeetCode",
      titlePrefix: "O LeetCode me deixou ",
      titleHighlight: "humilde",
      description:
        "Ele olha na minha cara, coloca a tag \"Easy\" e eu levo um tempo considerável encarando a tela repensando todas as minhas escolhas de vida — até um simples Two Sum virar jornada épica.",
      badges: [
        "Nível: Easy (segundo ele)",
        "Tempo: 5 min → Real: 47 min",
        "Big O: O(fé)",
      ],
      problemTitle: "1. Two Sum",
      difficulty: "Easy",
      codeComment: "// tentativa #4 — juro que agora vai",
      runButton: "Rodar código",
      results: [
        {
          status: "Wrong Answer",
          detail: "Esqueci de dar return no resultado 😅",
          tone: "warn",
        },
        {
          status: "Time Limit Exceeded",
          detail: "Dois for aninhados na força do ódio 🔥",
          tone: "warn",
        },
        {
          status: "Accepted!",
          detail: "Passou! Beats 4.2% (não me pergunte como) 🎉",
          tone: "ok",
        },
      ],
    },
    rightClick: "feito com muito amor @2026💙",
    rightClickChristmas: "feito com muito amor 🎄 @2026💙",
  },
  en: {
    header: {
      home: "Home",
      about: "About",
      resume: "Resume",
      switchToLangLabel: "Mudar site para português",
      toggleButtonText: "BR",
    },
    home: {
      heroGreeting: "Hi, I'm Leo, ",
      heroHighlight: "Front-end Developer",
      heroRest: "passionate about motion and UX / UI",
      heroSubtitle:
        "I design and build interfaces focused on clarity, performance, and human-centered interaction.",
      heroMediaAlt: "Visual motion",
      projects: {
        vyver: {
          title: "Vyver",
          meta: "Vyver · Shipped · 2024",
          description:
            "Worked on mobile interface design and development, creating user flows and components focused on user experience.",
        },
        porto: {
          title: "Porto APP",
          meta: "Porto Seguro · Private · 2023",
          description:
            "Worked on the internal Toaki Web system, resolving technical tickets and implementing improvements and new features for operational support.",
        },
        anb: {
          title: "ANB Club",
          meta: "ANB · Private · 2024",
          description:
            "Refactored the entire website frontend, reorganizing the codebase and improving performance, maintainability, and visual consistency.",
        },
        scooby: {
          title: "Scooby Doo Cadê Você",
          meta: "Volunteer Project · Concept · 2024",
          description:
            "Volunteer project created to help victims of the Rio Grande do Sul floods locate and reunite with their lost pets.",
        },
        medgrupo: {
          title: "MedGrupo",
          meta: "MedGrupo · Private · 2025/2026",
          description:
            "Development and evolution of MedSoft, an educational platform for medical residency prep, built with Angular, TypeScript, and NgRx.",
        },
      },
    },
    about: {
      eyebrow: "About me",
      titlePrefix: "Learn more ",
      titleHighlight: "about Leonardo",
      paragraphs: [
        "I am a Frontend Engineer focused on building clear, high-performance, user-centered interfaces. Over the past few years, I have been developing digital products for companies and real-impact projects, always seeking a balance between technical quality and user experience.",
        "Throughout my journey, I have worked on mobile and web projects, from internal systems to applications used by thousands of people. I believe writing code is also about solving human problems — understanding context, simplifying flows, and making thoughtful decisions.",
        "I enjoy collaborative environments, continuous learning, and challenges that require critical thinking. Curiosity and accountability are what guide my work every day.",
      ],
      imageAlt: "Leonardo working",
    },
    vyverCase: {
      lead: "Mobile platform created to improve the nightlife experience, allowing users to buy tickets, order drinks, and interact socially directly through the app.",
      info: {
        deliverablesTitle: "Deliverables",
        deliverables: ["Mobile Frontend", "Interfaces"],
        toolsTitle: "Tools",
        tools: ["React Native", "TypeScript"],
        statusTitle: "Status",
        status: ["In production", "App Store & Play Store"],
        teamTitle: "Team",
        team: ["1 Frontend Dev", "1 Senior Dev"],
      },
      sections: [
        {
          title: "Challenge",
          text: "Before Vyver, drink orders and entry control at clubs caused endless lines and crowding. The challenge was to create a clear, fast, and accessible experience, even for users with little familiarity with technology.",
        },
        {
          title: "Project context",
          text: "Vyver is a mobile platform aimed at a young audience, enabling ticket purchases and transfers, in-app drink orders, and a social connection system based on popularity inside venues.",
        },
        {
          title: "My role",
          text: "I worked as the developer responsible for 100% of the application's frontend. My work focused on faithful UI implementation, creating clear flows, and paying close attention to user experience.",
        },
        {
          title: "Learnings",
          text: "This was one of my first real projects at a company. I learned that understanding the problem and planning development is just as important as writing code. Even with a tight schedule, it became clear that jumping into code without a strategy compromises user experience, scalability, and team focus.",
        },
      ],
    },
    scoobyCase: {
      title: "Scooby Cadê Você",
      description:
        "Website created during the floods in Rio Grande do Sul to help people reunite with their lost pets during a moment of extreme urgency.",
      meta: ["Frontend Engineering", "Volunteer Project", "React · TypeScript", "2024"],
      info: [
        {
          title: "Context",
          lines: ["RS Floods", "Volunteer project"],
        },
        {
          title: "Audience",
          lines: ["Flood victims", "Rescuers and shelters"],
        },
        {
          title: "My role",
          lines: ["Frontend Engineer", "Responsible for 100% of frontend"],
        },
        {
          title: "Impact",
          lines: ["100k+ users", "76k+ pets reunited"],
        },
      ],
      sections: [
        {
          title: "Context",
          paragraphs: [
            "During the floods in Rio Grande do Sul, thousands of families were affected and many pets went missing. Information about lost animals was scattered across social media, images, and unformatted messages, making reunions difficult.",
            "Scooby Cadê Você emerged as a volunteer initiative by a group of developers aiming to build a simple, fast, and accessible solution to centralize that information.",
          ],
        },
        {
          title: "The problem",
          paragraphs: [
            "The main challenge was building a platform that could be used by people in a fragile emotional state, many of them with little or no familiarity with technology.",
            "In addition, time was critical. Every second mattered so that pets could be reunited as quickly as possible.",
          ],
        },
        {
          title: "The solution",
          paragraphs: [
            "The platform allowed users to register lost or found pets by entering detailed information such as name, age, color, breed, weight, and visual traits, along with photo uploads.",
            "The system scanned the database to check whether the animal had already been registered previously, making identification and reunion much easier.",
          ],
        },
        {
          title: "My role",
          paragraphs: [
            "I worked in a team of 9 developers and was responsible for 100% of the application's frontend, building all interfaces and user flows.",
            "My focus was ensuring a simple, clear, and accessible experience, prioritizing usability during a time of high emotional pressure.",
          ],
        },
        {
          title: "Challenges",
          paragraphs: [
            "The biggest challenge was designing an extremely simple UX for people who had never used a digital platform before, ensuring anyone could register or search for a pet effortlessly.",
            "Another critical point was making quick decisions while the system was already live and evolving.",
          ],
        },
        {
          title: "Technologies",
          paragraphs: [
            "React, TypeScript, Radix Primitives, shadcn/ui, TanStack React Query, Axios, React Hook Form, Zod, Lucide React, Tailwind CSS, and React Router DOM.",
          ],
        },
        {
          title: "Result",
          paragraphs: [
            "The project had a real and meaningful impact. Approximately 100,000 people used the platform and over 76,000 pets were reunited with their families.",
          ],
        },
        {
          title: "Learnings",
          paragraphs: [
            "This project reinforced the importance of empathy, responsibility, simplicity, and real-world impact through code. I learned that in critical situations, fast decisions and staying focused on the right problem make all the difference.",
          ],
        },
      ],
    },
    medgrupoCase: {
      title: "MedSoft — Educational Platform",
      description:
        "A case study about my work on MedSoft, MedGrupo's educational platform for medical residency exam preparation, focused on product evolution, integrations, and fast response to day-to-day demands.",
      meta: ["Frontend Engineering", "MedGrupo/Falife", "Angular · TypeScript", "2025/2026"],
      info: [
        {
          title: "Context",
          lines: ["MedSoft / MedGrupo", "Educational platform"],
        },
        {
          title: "My role",
          lines: ["Front-end Developer (Mid-level)", "Team Charizard"],
        },
        {
          title: "Stack",
          lines: ["Angular, TypeScript, NgRx", "AWS · REST APIs"],
        },
        {
          title: "Impact",
          lines: ["Faster support for instructors", "Simpler content operations"],
        },
      ],
      sections: [
        {
          title: "Context",
          paragraphs: [
            "MedSoft is an educational platform by MedGrupo built to support recently graduated doctors preparing for medical residency exams. The product brings courses and mock exams together in a continuously evolving digital environment.",
            "The platform is composed of different modules, including the Admin environment and MedSoft, which requires consistent integrations and attention to the end-to-end flow.",
          ],
        },
        {
          title: "The problem",
          paragraphs: [
            "The challenge was to evolve an existing platform without losing consistency across modules, delivering new features and fixes with both speed and quality.",
            "There were also urgent operational demands, such as content updates and adjustments needed to ensure instructors and students had the right experience at the right time.",
          ],
        },
        {
          title: "The solution",
          paragraphs: [
            "I built the Icons Screen, a feature that connects the Admin environment to MedSoft, making it easier to manage and use icons across the platform.",
            "I also handled updates to instructors' photos and information on AWS, reflecting changes in real time on the platform and ensuring the displayed content was always up to date.",
          ],
        },
        {
          title: "My role",
          paragraphs: [
            "I worked as a mid-level Front-end Developer on Team Charizard, building and maintaining features with Angular, TypeScript, and NgRx, and integrating the front end with REST APIs.",
            "I collaborated closely with QA and back-end developers, tracking work in Kanbanize and communicating through Slack, with a focus on solving problems quickly and clearly for both the team and the instructors.",
          ],
        },
        {
          title: "Challenges",
          paragraphs: [
            "One of the main challenges was handling urgent requests while maintaining delivery quality, especially during critical periods of the platform's operation.",
            "On mock-exam days, it was common to stay up until around midnight to test and validate the exams as soon as the database turned over, making sure everything worked correctly for the students.",
          ],
        },
        {
          title: "Technologies",
          paragraphs: [
            "Angular, TypeScript, NgRx, REST APIs, AWS, Git, Git Flow, Kanbanize, and Slack.",
          ],
        },
        {
          title: "Result",
          paragraphs: [
            "The deliveries brought more agility to content operations. The Icons Screen made it easier to create new courses and update photos, simplifying this workflow in day-to-day work.",
            "I began receiving frequent praise from instructors for the fast response and for how much easier the improvements made their routine, which became a regular expression of appreciation for the support and deliveries.",
          ],
        },
        {
          title: "Learnings",
          paragraphs: [
            "This work reinforced the importance of ownership: seeing a delivery through to the end, especially during critical moments like the mock-exam turnover.",
            "It also strengthened my communication with the people who use the product and my care in balancing speed, quality, and reliability on a platform that directly impacts students and instructors.",
          ],
        },
      ],
    },
    footer: {
      heading: "Nice to see you here!",
      desktopHint: "This site is best viewed on a desktop computer.",
      copy: "Made with love © 2026 Leonardo Moreno",
      copyChristmas: "Made with love 🎄 © 2026 Leonardo Moreno",
    },
    leetcode: {
      eyebrow: "Humility Log · LeetCode",
      titlePrefix: "LeetCode kept me ",
      titleHighlight: "humble",
      description:
        "It looks me straight in the eye, slaps an \"Easy\" tag on the problem, and I still take a considerable amount of time staring at the screen questioning my life choices — turning a simple Two Sum into a full boss fight.",
      badges: [
        "Difficulty: Easy (allegedly)",
        "Est: 5 min → Actual: 47 min",
        "Big O: O(hope)",
      ],
      problemTitle: "1. Two Sum",
      difficulty: "Easy",
      codeComment: "// attempt #4 — this time for real",
      runButton: "Run code",
      results: [
        {
          status: "Wrong Answer",
          detail: "Forgot to actually return the result 😅",
          tone: "warn",
        },
        {
          status: "Time Limit Exceeded",
          detail: "Nested loops powered by pure stubbornness 🔥",
          tone: "warn",
        },
        {
          status: "Accepted!",
          detail: "Passed! Beats 4.2% (please don't ask how) 🎉",
          tone: "ok",
        },
      ],
    },
    rightClick: "made with lots of love @2026💙",
    rightClickChristmas: "made with lots of love 🎄 @2026💙",
  },
} as const;
