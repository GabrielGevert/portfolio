"use client";

import React, { forwardRef, useRef } from "react";
import { useLanguage } from "@/utils/LanguageContext";
import { useReveal } from "@/utils/use-reveal";
import { Container, Card } from "@/components";
import {
  AboutMeCardsWrap,
  AboutMeContainer,
  AboutMeText,
  AboutMeTitle,
  AboutMeWrapTexts,
  AboutMeYears,
  AboutMeYearsExplanation,
} from "./styles";
import { Brain, CloudCog, Rocket, Server } from "lucide-react";

const translations = {
  en: {
    title: "About me:",
    text: "Hi, I'm Gabriel Gevert, a Full-Stack Software Engineer working with software development since 2020. I feel at home across every layer of a web application, from the front-end to the back-end, with AWS as the home of my back-ends and Agentic AI (agents, RAG and semantic search) among my specialties. I focus on quality, best practices and close collaboration with the team. These are my main areas:",
    explanation:
      "Years building software end to end, always learning and improving with each project alongside the team.",
  },
  pt: {
    title: "Sobre mim:",
    text: "Olá, sou Gabriel Gevert, Engenheiro de Software Full-Stack atuando com desenvolvimento de software desde 2020. Me sinto à vontade em todas as camadas de uma aplicação web, do front-end ao back-end, com a AWS como casa dos meus back-ends e IA Agêntica (agentes, RAG e busca semântica) entre as minhas especialidades. Tenho foco em qualidade, boas práticas e colaboração próxima com o time. Estas são minhas principais áreas:",
    explanation:
      "Anos construindo software de ponta a ponta, sempre aprendendo e melhorando a cada projeto junto com o time.",
  },
};

const AboutMe = forwardRef<HTMLDivElement>((props, ref) => {
  const { isEnglish } = useLanguage();
  const currentLanguage = isEnglish ? "en" : "pt";
  const innerRef = useRef<HTMLDivElement>(null);
  useReveal(innerRef);

  const cardsMock = [
    {
      title: isEnglish ? "Web Development" : "Desenvolvimento Web",
      icon: <Rocket />,
    },
    {
      title: isEnglish ? "Back-end & APIs" : "Back-end & APIs",
      icon: <Server />,
    },
    {
      title: isEnglish ? "Cloud & AWS" : "Cloud & AWS",
      icon: <CloudCog />,
    },
    {
      title: isEnglish ? "Agentic AI" : "IA Agêntica",
      icon: <Brain />,
    },
  ];

  return (
    <Container ref={ref} className="top">
      <AboutMeContainer ref={innerRef}>
        <AboutMeTitle>{translations[currentLanguage].title}</AboutMeTitle>
        <AboutMeText>{translations[currentLanguage].text}</AboutMeText>
        <AboutMeWrapTexts>
          <AboutMeYears>6+</AboutMeYears>
          <AboutMeYearsExplanation>
            {translations[currentLanguage].explanation}
          </AboutMeYearsExplanation>
        </AboutMeWrapTexts>
        <AboutMeCardsWrap>
          {cardsMock.map((card, index) => (
            <Card key={index} title={card.title} icon={card.icon} />
          ))}
        </AboutMeCardsWrap>
      </AboutMeContainer>
    </Container>
  );
});

export default AboutMe;
