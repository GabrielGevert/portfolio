"use client";

import { PDFDownloadLink } from "@react-pdf/renderer";
import { CoverLetterDocument } from "./CoverLetterPdf";

const coverLettersPT = {
  generic: {
    title: "Carta de Apresentação - Gabriel Gevert",
    paragraphs: [
      "Olá! Sou Gabriel, desenvolvedor Full Stack desde 2020. No frontend, trabalho diariamente com React, Next.js e TypeScript, com foco em performance, acessibilidade e experiência de usuário. No backend, minha força está em Node.js, NestJS e Python, rodando em arquiteturas serverless na AWS.",
      "Mais do que escrever código, gosto de ser dono de produtos reais. Construí e mantenho o Inefavel Academy de ponta a ponta, uma plataforma com 1.000+ vendas em produção, e contribuí em projetos para marcas globais como Coca-Cola e McKinsey, incluindo o Chicken Screams for Coke, premiado com Ouro no Cannes Lions 2026.",
      "Tenho interesse na vaga de [VAGA] na [EMPRESA] e adoraria conversar sobre como posso contribuir com sua equipe.",
    ],
    portfolio: "gabrielgevert.github.io/portfolio",
    linkedin: "linkedin.com/in/gabrielgevert",
    closing: "Atenciosamente,",
    name: "Gabriel Gevert",
  },

  totvs: {
    title: "Carta de Apresentação - TOTVS RD Station",
    paragraphs: [
      "Olá! Sou Gabriel, desenvolvedor Full Stack com foco forte em frontend. Tenho 6 anos de experiência construindo aplicações de ponta a ponta, e nos últimos anos tenho me especializado em React, Next.js e TypeScript, sempre com atenção obsessiva a performance, acessibilidade e experiência de usuário.",
      "Sua vaga me chamou atenção exatamente porque combina com meu jeito de trabalhar. Sou movido por ciclos curtos, experimentação e impacto real. No Inefavel Academy, que mantenho em produção, entreguei features rapidamente com testes automatizados (Jest e Testing Library) e monitoramento constante de performance. Também tenho experiência com integração de APIs RESTful, consumo de Design System e código limpo seguindo SOLID e Clean Code.",
      "Um diferencial meu é que trabalho conscientemente com IA no dia a dia para acelerar entregas sem comprometer qualidade. Além disso, tenho noções sólidas de backend (Node.js e NestJS), experiência com Docker, e já trabalhei em jornadas de adoção e experimentação em plataformas com usuários reais.",
      "Contribuí também em projetos para marcas globais como Coca-Cola e McKinsey, o que me deu visão clara de como construir interfaces que geram resultado real. Sou exatamente o tipo de pessoa que se incomoda com o status quo e busca evoluir constantemente.",
      "Tenho forte interesse no desafio de melhorar jornadas de adoção na RD Station, e adoraria conversar sobre como posso potencializar o crescimento do seu time PLG.",
    ],
    portfolio: "gabrielgevert.github.io/portfolio",
    linkedin: "linkedin.com/in/gabrielgevert",
    closing: "Atenciosamente,",
    name: "Gabriel Gevert",
  },
};

const coverLettersEN = {
  generic: {
    title: "Cover Letter - Gabriel Gevert",
    paragraphs: [
      "Hi! I'm a Full Stack Developer who has been building complete applications end to end since 2020. On the frontend, I work daily with React, Next.js and TypeScript, with a strong focus on performance, accessibility and user experience. On the backend, my biggest strength is Node.js, NestJS and Python running on serverless AWS architectures.",
      "More than writing code, I like to own real products. I built and run Inefavel Academy end to end, a platform with 1,000+ sales in production, and I've contributed to projects for global brands like Coca-Cola and McKinsey, including Chicken Screams for Coke, which won Gold at Cannes Lions 2026.",
      "I'm interested in the [ROLE] position at [COMPANY] and would love to discuss how I can contribute to your team.",
    ],
    portfolio: "gabrielgevert.github.io/portfolio/?lang=en",
    linkedin: "linkedin.com/in/gabrielgevert/?locale=en-US",
    closing: "Best regards,",
    name: "Gabriel Gevert",
  },

  totvs: {
    title: "Cover Letter - TOTVS RD Station",
    paragraphs: [
      "Hi! I'm a Full Stack Developer with a strong focus on frontend. I've spent 6 years building complete applications end to end, and in recent years I've specialized in React, Next.js and TypeScript, always with meticulous attention to performance, accessibility and user experience.",
      "Your role caught my attention because it aligns perfectly with how I work. I'm driven by short cycles, experimentation and real impact. In Inefavel Academy, which I maintain in production, I delivered features quickly with automated tests (Jest and Testing Library) and constant performance monitoring. I also have experience with RESTful API integration, Design System consumption and clean code following SOLID and Clean Code principles.",
      "A key strength of mine is that I use AI consciously and daily to accelerate deliveries without compromising quality. Additionally, I have solid backend knowledge (Node.js and NestJS), Docker experience, and have worked on adoption journeys and experimentation in real-world user platforms.",
      "I've also contributed to projects for global brands like Coca-Cola and McKinsey, which gave me clear insight into how to build interfaces that drive real results. I'm exactly the kind of person who is uncomfortable with the status quo and constantly seeks to evolve.",
      "I'm genuinely interested in the challenge of improving adoption journeys at RD Station, and would love to discuss how I can help boost growth for your PLG team.",
    ],
    portfolio: "gabrielgevert.github.io/portfolio/?lang=en",
    linkedin: "linkedin.com/in/gabrielgevert/?locale=en-US",
    closing: "Best regards,",
    name: "Gabriel Gevert",
  },
};

export default function CoverLettersPage() {
  return (
    <div style={{ padding: "40px", fontFamily: "system-ui" }}>
      <h1>Cover Letters</h1>

      <section style={{ marginBottom: "40px" }}>
        <h2>Português</h2>

        <div style={{ marginBottom: "20px" }}>
          <h3>Carta Genérica</h3>
          <PDFDownloadLink
            document={
              <CoverLetterDocument data={coverLettersPT.generic} theme="dark" />
            }
            fileName="Carta_Apresentacao_Gabriel_Gevert.pdf"
            style={{
              padding: "10px 20px",
              backgroundColor: "#9D8DF2",
              color: "#fff",
              borderRadius: "4px",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            {({ loading }) => (loading ? "Gerando..." : "Download PDF")}
          </PDFDownloadLink>
        </div>

        <div>
          <h3>TOTVS / RD Station</h3>
          <PDFDownloadLink
            document={
              <CoverLetterDocument data={coverLettersPT.totvs} theme="dark" />
            }
            fileName="Carta_Apresentacao_TOTVS_Gabriel_Gevert.pdf"
            style={{
              padding: "10px 20px",
              backgroundColor: "#9D8DF2",
              color: "#fff",
              borderRadius: "4px",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            {({ loading }) => (loading ? "Gerando..." : "Download PDF")}
          </PDFDownloadLink>
        </div>
      </section>

      <section>
        <h2>English</h2>

        <div style={{ marginBottom: "20px" }}>
          <h3>Generic Cover Letter</h3>
          <PDFDownloadLink
            document={
              <CoverLetterDocument data={coverLettersEN.generic} theme="dark" />
            }
            fileName="Cover_Letter_Gabriel_Gevert.pdf"
            style={{
              padding: "10px 20px",
              backgroundColor: "#9D8DF2",
              color: "#fff",
              borderRadius: "4px",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            {({ loading }) => (loading ? "Generating..." : "Download PDF")}
          </PDFDownloadLink>
        </div>

        <div>
          <h3>TOTVS / RD Station</h3>
          <PDFDownloadLink
            document={
              <CoverLetterDocument data={coverLettersEN.totvs} theme="dark" />
            }
            fileName="Cover_Letter_TOTVS_Gabriel_Gevert.pdf"
            style={{
              padding: "10px 20px",
              backgroundColor: "#9D8DF2",
              color: "#fff",
              borderRadius: "4px",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            {({ loading }) => (loading ? "Generating..." : "Download PDF")}
          </PDFDownloadLink>
        </div>
      </section>
    </div>
  );
}
