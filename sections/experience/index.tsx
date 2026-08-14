"use client";
import React, { forwardRef, useRef } from "react";
import { Container } from "@/components";
import { useLanguage } from "@/utils/LanguageContext";
import { useReveal } from "@/utils/use-reveal";
import {
  CurrentBadge,
  ExperienceCta,
  ExperienceContainer,
  ExperienceText,
  ExperienceTitle,
  Timeline,
  TimelineCard,
  TimelineCompany,
  TimelineDescription,
  TimelineDot,
  TimelineHead,
  TimelineItem,
  TimelinePeriod,
  TimelineRole,
  TimelineTag,
  TimelineTags,
} from "./styles";

const translation = {
  en: {
    title: "Professional experience:",
    text: "My most recent and main experiences. I have others in my CV, but these best represent my work as a full stack developer.",
    current: "Current",
    cv: "View full CV",
    items: [
      {
        role: "Full-Stack Software Engineer",
        company: "SAMPI",
        period: "Feb 2026 - Present",
        current: true,
        description:
          "AI marketing platform where brands create, publish and measure content with AI agents. I built social publishing integrations (TikTok from scratch, YouTube end to end, LinkedIn carousels), an end-to-end WhatsApp AI bot that creates on-brand creatives in chat, a video pipeline with Whisper transcription and FFmpeg caption burn-in, and the entire metrics and analytics layer, turned into an AI insights engine where agents use RAG over a Neo4j knowledge graph to tell brands what works, where and why. Node.js and React on Google Cloud Run.",
        tags: ["Node.js", "React", "Google Cloud", "Neo4j", "RAG", "AI Agents"],
      },
      {
        role: "Full-Stack Software Engineer & Game Developer",
        company: "Form&Fun Studio",
        period: "Feb 2025 - Present",
        current: true,
        description:
          "Creative technology studio building interactive experiences for global brands like Coca-Cola and McKinsey. I developed the first playable prototypes and the TypeScript voice-scoring API of Coca-Cola's Chicken Scream web game, part of a campaign awarded Gold at Cannes Lions 2026; I was the sole author of the template and motion engine behind SwipeBio (React 19, GSAP); I engineered the real-time voice layer of Marv, an AI assistant built for McKinsey (ElevenLabs, AWS Transcribe streaming), cutting response latency from 10-15 seconds to near real-time; and I shipped web, cloud and game software for large brand activations on AWS.",
        tags: ["React", "TypeScript", "Node.js", "AWS", "AI", "Cannes Lions 🏆"],
      },
      {
        role: "Full-Stack Software Engineer",
        company: "L8 Group",
        period: "Sep 2024 - Present",
        current: true,
        description:
          "I develop core features for the body-camera video evidence platform used by the Rio de Janeiro State Military Police (PMERJ): advanced video search with GPS and date indexing, synchronized multi-camera playback, and the platform's security and audit layer. I also built the SFTPGo managed file transfer module in a contract management platform, and I support full stack applications with React, Node.js, TypeScript, TypeORM, PostgreSQL, Laravel and Docker.",
        tags: ["React", "Node.js", "TypeScript", "Docker", "PostgreSQL", "Laravel"],
      },
    ],
  },
  pt: {
    title: "Experiência profissional:",
    text: "Minhas experiências mais recentes e principais. Tenho outras no currículo, mas estas são as que melhor representam meu trabalho como dev full stack.",
    current: "Atual",
    cv: "Ver currículo completo",
    items: [
      {
        role: "Engenheiro de Software Full-Stack",
        company: "SAMPI",
        period: "Fev 2026 - Atual",
        current: true,
        description:
          "Plataforma de marketing com IA onde marcas criam, publicam e medem conteúdo com agentes de IA. Construí integrações de publicação (TikTok do zero, YouTube de ponta a ponta, carrosséis no LinkedIn), um bot de IA no WhatsApp que cria criativos com a identidade da marca no chat, o pipeline de vídeo com transcrição Whisper e legendas via FFmpeg, e toda a camada de métricas e analytics, transformada em um motor de insights onde agentes usam RAG sobre um grafo de conhecimento no Neo4j para dizer à marca o que funciona, onde e por quê. Node.js e React no Google Cloud Run.",
        tags: ["Node.js", "React", "Google Cloud", "Neo4j", "RAG", "Agentes de IA"],
      },
      {
        role: "Engenheiro de Software Full-Stack & Game Developer",
        company: "Form&Fun Studio",
        period: "Fev 2025 - Atual",
        current: true,
        description:
          "Estúdio de tecnologia criativa que constrói experiências interativas para marcas globais como Coca-Cola e McKinsey. Desenvolvi os primeiros protótipos jogáveis e a API de pontuação por voz em TypeScript do web game Chicken Scream da Coca-Cola, parte de uma campanha premiada com Ouro no Cannes Lions 2026; fui autor único do motor de templates e animação do SwipeBio (React 19, GSAP); fui responsável pela camada de voz em tempo real do Marv, assistente de IA construído para a McKinsey (ElevenLabs, AWS Transcribe streaming), reduzindo a latência de resposta de 10 a 15 segundos para praticamente tempo real; e entreguei software web, cloud e de jogos para grandes ativações de marca na AWS.",
        tags: ["React", "TypeScript", "Node.js", "AWS", "IA", "Cannes Lions 🏆"],
      },
      {
        role: "Engenheiro de Software Full-Stack",
        company: "L8 Group",
        period: "Set 2024 - Atual",
        current: true,
        description:
          "Desenvolvo funcionalidades centrais da plataforma de gestão de evidências em vídeo de câmeras corporais usada pela Polícia Militar do Estado do Rio de Janeiro (PMERJ): busca avançada de vídeos com GPS e indexação por data, reprodução multi-câmera sincronizada e a camada de segurança e auditoria da plataforma. Também construí o módulo de transferência gerenciada de arquivos com SFTPGo em uma plataforma de gestão de contratos, e dou suporte a aplicações full stack com React, Node.js, TypeScript, TypeORM, PostgreSQL, Laravel e Docker.",
        tags: ["React", "Node.js", "TypeScript", "Docker", "PostgreSQL", "Laravel"],
      },
    ],
  },
};

const Experience = forwardRef<HTMLDivElement>((props, ref) => {
  const { isEnglish } = useLanguage();
  const currentLanguage = isEnglish ? "en" : "pt";
  const content = translation[currentLanguage];

  const timelineRef = useRef<HTMLDivElement>(null);
  useReveal(timelineRef, { y: 24 });

  return (
    <Container ref={ref}>
      <ExperienceContainer>
        <ExperienceTitle>{content.title}</ExperienceTitle>
        <ExperienceText>{content.text}</ExperienceText>
        <Timeline ref={timelineRef}>
          {content.items.map((item, index) => (
            <TimelineItem key={index}>
              <TimelineDot />
              <TimelineCard>
                <TimelineHead>
                  <TimelineRole>{item.role}</TimelineRole>
                  <TimelinePeriod>{item.period}</TimelinePeriod>
                </TimelineHead>
                <TimelineCompany>
                  {item.company}
                  {item.current && <CurrentBadge>{content.current}</CurrentBadge>}
                </TimelineCompany>
                <TimelineDescription>{item.description}</TimelineDescription>
                {item.tags.length > 0 && (
                  <TimelineTags>
                    {item.tags.map((tag) => (
                      <TimelineTag key={tag}>{tag}</TimelineTag>
                    ))}
                  </TimelineTags>
                )}
              </TimelineCard>
            </TimelineItem>
          ))}
        </Timeline>
        <ExperienceCta href="/portfolio/cv">{content.cv}</ExperienceCta>
      </ExperienceContainer>
    </Container>
  );
});

Experience.displayName = "Experience";

export default Experience;
