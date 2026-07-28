"use client";
import { Container, StacksCard } from "@/components";
import React, { forwardRef, useRef } from "react";
import { useLanguage } from "@/utils/LanguageContext";
import { useReveal } from "@/utils/use-reveal";
import { StacksCardsWrap, StacksContainer, StacksText, StacksTitle } from "./styles";
import {
  SiAwsamplify,
  SiDocker,
  SiFlutter,
  SiNestjs,
  SiNextdotjs,
  SiPython,
  SiTypescript,
  SiUnity,
} from "react-icons/si";
import { FaAws, FaLaravel, FaReact, FaRobot, FaBrain } from "react-icons/fa";
import { LiaNode } from "react-icons/lia";

const translation = {
  en: {
    title: "My main Stacks:",
    text: "The technologies I work with day to day, from the front-end to the back-end.",
    specialty: "Specialty",
  },
  pt: {
    title: "Minhas principais Stacks:",
    text: "As tecnologias com que trabalho no dia a dia, do front-end ao back-end.",
    specialty: "Especialidade",
  },
};

const Stacks = forwardRef<HTMLDivElement>((props, ref) => {
  const { isEnglish } = useLanguage();
  const currentLanguage = isEnglish ? "en" : "pt";
  const innerRef = useRef<HTMLDivElement>(null);
  useReveal(innerRef);

  const StacksCardMock = [
    {
      title: "AWS Amplify",
      icon: <SiAwsamplify />,
      description: "Gen2 · Serverless",
      starIcon: true,
      featured: true,
    },
    {
      title: "AWS",
      icon: <FaAws />,
      description: isEnglish ? "Complete ecosystem" : "Ecossistema completo",
      starIcon: true,
      featured: true,
    },
    {
      title: "NextJS",
      icon: <SiNextdotjs />,
      description: "Fullstack",
      starIcon: true,
      featured: true,
    },
    {
      title: "React",
      icon: <FaReact />,
      description: "Front-End",
      starIcon: true,
      featured: true,
    },
    {
      title: "Typescript",
      icon: <SiTypescript />,
      description: isEnglish ? "Language" : "Linguagem",
      starIcon: true,
      featured: true,
    },
    {
      title: "NodeJS",
      icon: <LiaNode />,
      description: "Back-End",
      starIcon: true,
      featured: true,
    },
    {
      title: isEnglish ? "AI" : "IA",
      icon: <FaRobot />,
      description: isEnglish ? "Graphs · RAG · Agents" : "Grafos · RAG · Agentes",
      starIcon: true,
      featured: true,
    },
    {
      title: "Claude & Gemini",
      icon: <FaBrain />,
      description: isEnglish ? "LLM · AI · Vision" : "LLM · IA · Visão",
      starIcon: true,
    },
    {
      title: "NestJS",
      icon: <SiNestjs />,
      description: "Back-End",
    },
    {
      title: "Laravel",
      icon: <FaLaravel />,
      description: "Back-End",
    },
    {
      title: "Python",
      icon: <SiPython />,
      description: isEnglish ? "AI · Back-End" : "IA · Back-End",
    },
    {
      title: "Docker",
      icon: <SiDocker />,
      description: "DevOps",
    },
    {
      title: "Flutter",
      icon: <SiFlutter />,
      description: "Mobile",
    },
    {
      title: "Unity",
      icon: <SiUnity />,
      description: isEnglish ? "Games · C#" : "Jogos · C#",
    },
  ];

  return (
    <Container ref={ref} className="color">
      <StacksContainer ref={innerRef}>
        <StacksTitle>{translation[currentLanguage].title}</StacksTitle>
        <StacksText>{translation[currentLanguage].text}</StacksText>
        <StacksCardsWrap>
          {StacksCardMock.map((card, index) => (
            <StacksCard
              key={index}
              title={card.title}
              icon={card.icon}
              description={card.description}
              starIcon={card.starIcon}
              featured={card.featured}
              badge={card.featured ? translation[currentLanguage].specialty : undefined}
            />
          ))}
        </StacksCardsWrap>
      </StacksContainer>
    </Container>
  );
});

export default Stacks;
