"use client";
import { Container, StacksCard } from "@/components";
import React, { forwardRef, useRef } from "react";
import { useLanguage } from "@/utils/LanguageContext";
import { useReveal } from "@/utils/use-reveal";
import {
  OtherTechChip,
  OtherTechTitle,
  OtherTechWrap,
  StacksCardsWrap,
  StacksContainer,
  StacksText,
  StacksTitle,
} from "./styles";
import { SiNextdotjs, SiTypescript } from "react-icons/si";
import { FaAws, FaReact, FaRobot, FaBrain } from "react-icons/fa";
import { LiaNode } from "react-icons/lia";

const translation = {
  en: {
    title: "My main Stacks:",
    text: "The stack I specialize in and use every day to ship products.",
    specialty: "Specialty",
    otherTitle: "Technologies I have also worked with:",
  },
  pt: {
    title: "Minhas principais Stacks:",
    text: "A stack em que sou especialista e uso todos os dias para entregar produtos.",
    specialty: "Especialidade",
    otherTitle: "Tecnologias com as quais também já trabalhei:",
  },
};

const otherTechs = [
  "AWS Amplify",
  "NestJS",
  "Laravel",
  "Python",
  "PHP",
  "Docker",
  "Google Cloud",
  "PostgreSQL",
  "Redis",
  "Neo4j",
  "Vue.js",
  "Flutter",
  "Unity",
];

const Stacks = forwardRef<HTMLDivElement>((props, ref) => {
  const { isEnglish } = useLanguage();
  const currentLanguage = isEnglish ? "en" : "pt";
  const innerRef = useRef<HTMLDivElement>(null);
  useReveal(innerRef);

  const StacksCardMock = [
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
      title: "NodeJS",
      icon: <LiaNode />,
      description: "Back-End",
      starIcon: true,
      featured: true,
    },
    {
      title: isEnglish ? "Agentic AI" : "IA Agêntica",
      icon: <FaRobot />,
      description: isEnglish ? "Agents · RAG" : "Agentes · RAG",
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
      title: "Typescript",
      icon: <SiTypescript />,
      description: isEnglish ? "Language" : "Linguagem",
      starIcon: true,
      featured: true,
    },
    {
      title: "Claude & Gemini",
      icon: <FaBrain />,
      description: isEnglish ? "LLM · AI · Vision" : "LLM · IA · Visão",
      starIcon: true,
      featured: true,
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
        <OtherTechTitle>{translation[currentLanguage].otherTitle}</OtherTechTitle>
        <OtherTechWrap>
          {otherTechs.map((tech) => (
            <OtherTechChip key={tech}>{tech}</OtherTechChip>
          ))}
        </OtherTechWrap>
      </StacksContainer>
    </Container>
  );
});

export default Stacks;
