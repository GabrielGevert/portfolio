"use client";

import React, { useEffect, useState } from "react";
import type { DocumentProps } from "@react-pdf/renderer";
import { useLanguage } from "@/utils/LanguageContext";
import { useTheme } from "@/utils/ThemeContext";
import { getLinkedinUrl } from "@/utils/links";
import {
  Download,
  Github,
  Globe,
  Home,
  Languages,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Phone,
  Sun,
} from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbCurrent,
  BreadcrumbLink,
  BreadcrumbSep,
  CvContact,
  CvContacts,
  CvHead,
  CvLocation,
  CvName,
  CvRole,
  CvScreen,
  ExpBullet,
  ExpBullets,
  ExpCompany,
  ExpCompanyLink,
  ExpHead,
  ExpItem,
  ExpPeriod,
  ExpRole,
  ExpRoleLink,
  Paper,
  Section,
  SectionTitle,
  SkillItems,
  SkillLabel,
  SkillRow,
  Summary,
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
} from "./styles";

const content = {
  pt: {
    role: "Engenheiro de Software Full-Stack | Next.js, React, Node.js, IA Agêntica & AWS",
    location: "Curitiba, PR, Brasil",
    print: "Baixar Currículo",
    downloading: "Gerando...",
    homeLabel: "Início",
    pageLabel: "Currículo",
    summaryTitle: "Resumo",
    summary:
      "Engenheiro de Software Full-Stack construindo aplicações web completas desde 2020, do front-end ao back-end. Next.js, React e Node.js são minha stack principal, com IA Agêntica (agentes, RAG e busca semântica) e AWS entre minhas especialidades. Mantenho produtos próprios em produção, como o Protocolo Academy (1.000+ vendas), e já entreguei projetos para marcas globais como Coca-Cola, com campanha premiada com Ouro no Cannes Lions, e McKinsey. Foco em qualidade, boas práticas e colaboração próxima com o time.",
    experienceTitle: "Experiência profissional",
    projectsTitle: "Projetos",
    achievementsTitle: "Conquistas",
    educationTitle: "Formação",
    skillsTitle: "Habilidades",
    languagesTitle: "Idiomas",
    present: "Atual",
    experience: [
      {
        role: "Engenheiro de Software Full-Stack",
        company: "SAMPI",
        period: "Fev 2026 - Atual",
        bullets: [
          "Construí integrações de publicação: TikTok do zero (OAuth, regras de publicação e renovação de token), YouTube de ponta a ponta e carrosséis no LinkedIn, além de ajustes em Instagram, Facebook, X e WordPress. Node.js e Express no Google Cloud Run.",
          "Criei um bot de IA no WhatsApp que gera criativos com a identidade da marca no chat (WhatsApp Flows, brand kit como base de conhecimento, Claude e Gemini) e o pipeline de vídeo com transcrição Whisper, editor de legendas e queima via FFmpeg.",
          "Construí do zero toda a camada de métricas e analytics e a transformei em um motor de insights com IA: adapters para mais de 7 plataformas, agregação Cypher no Neo4j, dashboards em React e agentes usando RAG sobre o grafo de conhecimento.",
        ],
      },
      {
        role: "Engenheiro de Software Full-Stack & Game Developer",
        company: "Form&Fun Studio",
        period: "Fev 2025 - Atual",
        bullets: [
          "Desenvolvi os primeiros protótipos jogáveis e a API de abstração em TypeScript do web game Chicken Scream da Coca-Cola, parte de uma campanha premiada com Ouro no Cannes Lions 2026.",
          "Fui responsável por toda a camada de rede e voz em tempo real do Marv, assistente de IA construído para a McKinsey: ElevenLabs via WebSocket, AWS Transcribe streaming para wake word, Cognito e AppSync. A arquitetura V3 reduziu a latência de resposta de 10 a 15 segundos para praticamente tempo real.",
          "Autor único do motor de templates e animação do SwipeBio (React 19, TypeScript, GSAP) e entregas web e cloud para grandes ativações de marca: dashboard em Next.js 15 com AWS Amplify Gen2 e Cognito, telão 4K em React e jogos em Unity.",
        ],
      },
      {
        role: "Engenheiro de Software Full-Stack",
        company: "L8 Group",
        period: "Set 2024 - Atual",
        bullets: [
          "Desenvolvo funcionalidades centrais da plataforma de gestão de evidências em vídeo de câmeras corporais usada pela Polícia Militar do Rio de Janeiro (PMERJ): busca avançada com GPS e indexação por data, reprodução multi-câmera sincronizada e a camada de segurança e auditoria (logs de acesso, motivo de login e permissões).",
          "Construí o módulo de transferência gerenciada de arquivos com SFTPGo em uma plataforma de gestão de contratos, e mantenho aplicações full stack com React, Node.js, TypeScript, TypeORM, PostgreSQL, Laravel e Docker.",
        ],
      },
      {
        role: "Desenvolvedor Full Stack",
        company: "Signotech",
        period: "Jun 2024 - Ago 2024",
        bullets: [
          "Desenvolvimento de aplicações de e-commerce e soluções full stack com React.js, Node.js, Next.js, JavaScript, PHP e Laravel.",
        ],
      },
      {
        role: "Desenvolvedor Front-end",
        company: "ISOCRM",
        period: "Dez 2021 - Jun 2023",
        bullets: [
          "Correção de bugs e implementação de novas funcionalidades em sistemas CRM modulares, com ExtJS, Python e SQL.",
        ],
      },
    ],
    projects: [
      {
        role: "Protocolo Academy",
        company: "Produto próprio · protocoloacademy.com",
        link: "https://www.protocoloacademy.com",
        period: "Produção",
        bullets: [
          "Plataforma de cursos e coaching com mais de 1.000 vendas, construída de ponta a ponta em arquitetura serverless na AWS (Amplify Gen 2, 70+ funções Lambda, AppSync, DynamoDB, Cognito).",
          "Dois gateways de pagamento (Stripe e Asaas) com PIX, cartão e parcelamento, idempotência completa e webhooks com assinatura verificada.",
          "Segurança aprovada em pentest profissional: JWT RS256, rate limiting, preço calculado no servidor e autorização em nível de campo. SEO dinâmico e dashboards de analytics.",
        ],
      },
      {
        role: "Coach Guaxi",
        company: "Produto próprio · guaxilolcoach.com",
        link: "https://www.guaxilolcoach.com",
        period: "Produção",
        bullets: [
          "Plataforma de coaching de League of Legends com agendamento de aulas, pagamentos via Asaas (PIX e parcelamento com idempotência) e Roleta de Campeões em canvas com 170+ campeões da API da Riot.",
        ],
      },
    ],
    achievements: [
      {
        role: "Ouro no Cannes Lions (Social & Creator Lions)",
        company: "Chicken Screams for Coke (Coca-Cola), com contribuição ativa no desenvolvimento",
        period: "2026",
        bullets: [],
      },
    ],
    education: [
      {
        role: "Bacharelado em Sistemas de Informação",
        company: "PUCPR",
        period: "2020 - 2025",
        bullets: [],
      },
    ],
    skills: [
      {
        label: "Front-end",
        items: "Next.js, React, TypeScript, JavaScript, HTML, CSS",
      },
      {
        label: "Back-end",
        items: "Node.js, Express, NestJS, TypeORM, Laravel, Python, PHP, SQL",
      },
      {
        label: "IA Agêntica",
        items: "Agentes de IA, RAG, busca semântica, knowledge graphs, Claude API, Gemini, prompt engineering",
      },
      {
        label: "Cloud & DevOps",
        items: "AWS (Amplify Gen2, Lambda, AppSync, DynamoDB, Cognito, S3, CloudFront), Google Cloud, Docker, CI/CD, Git",
      },
      {
        label: "Banco de dados",
        items: "DynamoDB, PostgreSQL, Redis, Neo4j",
      },
      { label: "Também trabalhei com", items: "Vue.js, Flutter, Unity" },
    ],
    languages: [
      { name: "Português", level: "Nativo" },
      { name: "Inglês", level: "B2+" },
    ],
  },
  en: {
    role: "Full-Stack Software Engineer | Next.js, React, Node.js, Agentic AI & AWS",
    location: "Curitiba, PR, Brazil",
    print: "Download CV",
    downloading: "Generating...",
    homeLabel: "Home",
    pageLabel: "CV",
    summaryTitle: "Summary",
    summary:
      "Full-Stack Software Engineer building complete web applications since 2020, from the front-end to the back-end. Next.js, React and Node.js are my core stack, with Agentic AI (agents, RAG and semantic search) and AWS among my specialties. I run my own products in production, like Protocolo Academy (1,000+ sales), and I have delivered projects for global brands such as Coca-Cola, with a campaign awarded Gold at Cannes Lions, and McKinsey. Focused on quality, best practices and close collaboration with the team.",
    experienceTitle: "Professional experience",
    projectsTitle: "Projects",
    achievementsTitle: "Achievements",
    educationTitle: "Education",
    skillsTitle: "Skills",
    languagesTitle: "Languages",
    present: "Present",
    experience: [
      {
        role: "Full-Stack Software Engineer",
        company: "SAMPI",
        period: "Feb 2026 - Present",
        bullets: [
          "Built the platform's publishing integrations: TikTok from scratch (OAuth, publishing rules and token renewal), YouTube end to end and LinkedIn carousels, plus improvements across Instagram, Facebook, X and WordPress. Node.js and Express on Google Cloud Run.",
          "Created a WhatsApp AI bot that generates on-brand creatives in chat (WhatsApp Flows, brand kit as knowledge base, Claude and Gemini) and the video pipeline with Whisper transcription, caption editor and FFmpeg burn-in.",
          "Built the entire metrics and analytics layer from scratch and turned it into an AI insights engine: adapters for 7+ platforms, Cypher aggregation in Neo4j, React dashboards and AI agents using RAG over the knowledge graph.",
        ],
      },
      {
        role: "Full-Stack Software Engineer & Game Developer",
        company: "Form&Fun Studio",
        period: "Feb 2025 - Present",
        bullets: [
          "Developed the first playable prototypes and the TypeScript abstraction API of Coca-Cola's Chicken Scream web game, part of a campaign awarded Gold at Cannes Lions 2026.",
          "Engineered the complete real-time networking and voice layer of Marv, an AI assistant built for McKinsey: ElevenLabs over WebSocket, AWS Transcribe streaming for wake-word detection, Cognito and AppSync. The V3 architecture cut response latency from 10-15 seconds to near real-time.",
          "Sole author of the template and motion engine behind SwipeBio (React 19, TypeScript, GSAP), plus web and cloud delivery for large brand activations: a Next.js 15 dashboard on AWS Amplify Gen2 with Cognito, a 4K big-screen display in React and Unity games.",
        ],
      },
      {
        role: "Full-Stack Software Engineer",
        company: "L8 Group",
        period: "Sep 2024 - Present",
        bullets: [
          "Develop core features for the body-camera video evidence platform used by the Rio de Janeiro State Military Police (PMERJ): advanced search with GPS and date indexing, synchronized multi-camera playback, and the security and audit layer (access logs, login reason and permissions).",
          "Built the SFTPGo managed file transfer module in a contract management platform, and maintain full stack applications with React, Node.js, TypeScript, TypeORM, PostgreSQL, Laravel and Docker.",
        ],
      },
      {
        role: "Full Stack Developer",
        company: "Signotech",
        period: "Jun 2024 - Aug 2024",
        bullets: [
          "Development of e-commerce applications and full stack solutions with React.js, Node.js, Next.js, JavaScript, PHP and Laravel.",
        ],
      },
      {
        role: "Front-end Developer",
        company: "ISOCRM",
        period: "Dec 2021 - Jun 2023",
        bullets: [
          "Bug fixing and implementation of new features in modular CRM systems, working with ExtJS, Python and SQL.",
        ],
      },
    ],
    projects: [
      {
        role: "Protocolo Academy",
        company: "Own product · protocoloacademy.com",
        link: "https://www.protocoloacademy.com",
        period: "Production",
        bullets: [
          "Courses and coaching platform with 1,000+ sales, built end to end on a serverless AWS architecture (Amplify Gen 2, 70+ Lambda functions, AppSync, DynamoDB, Cognito).",
          "Two payment gateways (Stripe and Asaas) with PIX, card and installments, full idempotency and signature-verified webhooks.",
          "Security approved in a professional pentest: RS256 JWT, rate limiting, server-side pricing and field-level authorization. Dynamic SEO and analytics dashboards.",
        ],
      },
      {
        role: "Coach Guaxi",
        company: "Own product · guaxilolcoach.com",
        link: "https://www.guaxilolcoach.com",
        period: "Production",
        bullets: [
          "League of Legends coaching platform with class scheduling, Asaas payments (PIX and installments with idempotency) and a canvas Champions Roulette loading 170+ champions from Riot's API.",
        ],
      },
    ],
    achievements: [
      {
        role: "Gold at Cannes Lions (Social & Creator Lions)",
        company: "Chicken Screams for Coke (Coca-Cola), with active contribution to development",
        period: "2026",
        bullets: [],
      },
    ],
    education: [
      {
        role: "Bachelor's degree in Information Systems",
        company: "PUCPR",
        period: "2020 - 2025",
        bullets: [],
      },
    ],
    skills: [
      {
        label: "Front-end",
        items: "Next.js, React, TypeScript, JavaScript, HTML, CSS",
      },
      {
        label: "Back-end",
        items: "Node.js, Express, NestJS, TypeORM, Laravel, Python, PHP, SQL",
      },
      {
        label: "Agentic AI",
        items: "AI agents, RAG, semantic search, knowledge graphs, Claude API, Gemini, prompt engineering",
      },
      {
        label: "Cloud & DevOps",
        items: "AWS (Amplify Gen2, Lambda, AppSync, DynamoDB, Cognito, S3, CloudFront), Google Cloud, Docker, CI/CD, Git",
      },
      {
        label: "Databases",
        items: "DynamoDB, PostgreSQL, Redis, Neo4j",
      },
      { label: "Also worked with", items: "Vue.js, Flutter, Unity" },
    ],
    languages: [
      { name: "Portuguese", level: "Native" },
      { name: "English", level: "B2+" },
    ],
  },
};

export default function CvPage() {
  const { isEnglish, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const data = isEnglish ? content.en : content.pt;
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    document.title = "Gabriel Gevert - CV";
  }, []);

  const handleDownload = async () => {
    setGenerating(true);
    try {
      const [{ pdf }, { CvDocument }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("./CvPdf"),
      ]);
      const blob = await pdf(
        React.createElement(CvDocument, {
          data: { ...data, linkedinUrl: getLinkedinUrl(isEnglish) },
          theme,
          language: isEnglish ? "en" : "pt-BR",
        }) as React.ReactElement<DocumentProps>
      ).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Gabriel-Gevert-CV.pdf";
      link.click();
      URL.revokeObjectURL(url);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <CvScreen>
      <Toolbar>
        <Breadcrumb aria-label="breadcrumb">
          <BreadcrumbLink href="/portfolio/">
            <Home />
            {data.homeLabel}
          </BreadcrumbLink>
          <BreadcrumbSep>/</BreadcrumbSep>
          <BreadcrumbCurrent>{data.pageLabel}</BreadcrumbCurrent>
        </Breadcrumb>
        <ToolbarGroup>
          <ToolbarButton
            onClick={toggleTheme}
            aria-label={
              isEnglish
                ? theme === "dark"
                  ? "Switch to light theme"
                  : "Switch to dark theme"
                : theme === "dark"
                ? "Mudar para tema claro"
                : "Mudar para tema escuro"
            }
          >
            {theme === "dark" ? <Sun /> : <Moon />}
          </ToolbarButton>
          <ToolbarButton
            onClick={toggleLanguage}
            aria-label="Trocar idioma / Switch language"
          >
            <Languages />
            {isEnglish ? "PT" : "EN"}
          </ToolbarButton>
          <ToolbarButton onClick={handleDownload} disabled={generating}>
            <Download />
            {generating ? data.downloading : data.print}
          </ToolbarButton>
        </ToolbarGroup>
      </Toolbar>

      <Paper>
        <CvHead>
          <CvName>Gabriel Gevert</CvName>
          <CvRole>{data.role}</CvRole>
          <CvLocation>
            <MapPin />
            {data.location}
          </CvLocation>
          <CvContacts>
            <CvContact href="mailto:gevertlolz@gmail.com">
              <Mail />
              gevertlolz@gmail.com
            </CvContact>
            <CvContact href="tel:+5541996790036">
              <Phone />
              +55 (41) 99679-0036
            </CvContact>
            <CvContact
              href={getLinkedinUrl(isEnglish)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin />
              in/gabriel-gevert
            </CvContact>
            <CvContact
              href="https://github.com/GabrielGevert"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github />
              GabrielGevert
            </CvContact>
            <CvContact
              href="https://gabrielgevert.github.io/portfolio/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Globe />
              Portfolio
            </CvContact>
          </CvContacts>
        </CvHead>

        <Section>
          <SectionTitle>{data.summaryTitle}</SectionTitle>
          <Summary>{data.summary}</Summary>
        </Section>

        <Section>
          <SectionTitle>{data.experienceTitle}</SectionTitle>
          {data.experience.map((item) => (
            <ExpItem key={`${item.company}-${item.period}`}>
              <ExpHead>
                <ExpRole>{item.role}</ExpRole>
                <ExpPeriod>{item.period}</ExpPeriod>
              </ExpHead>
              <ExpCompany>{item.company}</ExpCompany>
              <ExpBullets>
                {item.bullets.map((bullet, index) => (
                  <ExpBullet key={index}>{bullet}</ExpBullet>
                ))}
              </ExpBullets>
            </ExpItem>
          ))}
        </Section>

        <Section>
          <SectionTitle>{data.projectsTitle}</SectionTitle>
          {data.projects.map((item) => (
            <ExpItem key={`${item.company}-${item.role}`}>
              <ExpHead>
                <ExpRoleLink
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.role}
                </ExpRoleLink>
                {item.period && <ExpPeriod>{item.period}</ExpPeriod>}
              </ExpHead>
              <ExpCompanyLink
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.company}
              </ExpCompanyLink>
              <ExpBullets>
                {item.bullets.map((bullet, index) => (
                  <ExpBullet key={index}>{bullet}</ExpBullet>
                ))}
              </ExpBullets>
            </ExpItem>
          ))}
        </Section>

        <Section>
          <SectionTitle>{data.achievementsTitle}</SectionTitle>
          {data.achievements.map((item) => (
            <ExpItem key={`${item.role}`}>
              <ExpHead>
                <ExpRole>{item.role}</ExpRole>
                {item.period && <ExpPeriod>{item.period}</ExpPeriod>}
              </ExpHead>
              <ExpCompany>{item.company}</ExpCompany>
              {item.bullets.length > 0 && (
                <ExpBullets>
                  {item.bullets.map((bullet, index) => (
                    <ExpBullet key={index}>{bullet}</ExpBullet>
                  ))}
                </ExpBullets>
              )}
            </ExpItem>
          ))}
        </Section>

        <Section>
          <SectionTitle>{data.educationTitle}</SectionTitle>
          {data.education.map((item) => (
            <ExpItem key={`${item.company}-${item.period}`}>
              <ExpHead>
                <ExpRole>{item.role}</ExpRole>
                <ExpPeriod>{item.period}</ExpPeriod>
              </ExpHead>
              <ExpCompany>{item.company}</ExpCompany>
              {item.bullets.length > 0 && (
                <ExpBullets>
                  {item.bullets.map((bullet, index) => (
                    <ExpBullet key={index}>{bullet}</ExpBullet>
                  ))}
                </ExpBullets>
              )}
            </ExpItem>
          ))}
        </Section>

        <Section>
          <SectionTitle>{data.skillsTitle}</SectionTitle>
          {data.skills.map((group) => (
            <SkillRow key={group.label}>
              <SkillLabel>{group.label}</SkillLabel>
              <SkillItems>{group.items}</SkillItems>
            </SkillRow>
          ))}
        </Section>

        <Section>
          <SectionTitle>{data.languagesTitle}</SectionTitle>
          {data.languages.map((lang) => (
            <SkillRow key={lang.name}>
              <SkillLabel>{lang.name}</SkillLabel>
              <SkillItems>{lang.level}</SkillItems>
            </SkillRow>
          ))}
        </Section>
      </Paper>
    </CvScreen>
  );
}
