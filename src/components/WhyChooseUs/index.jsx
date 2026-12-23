import { BenefitCard } from "../BenefitCard";
import { SessionHeader } from "../SectionHeader";
import Ray from "../../assets/whyChooseUs/ray.svg";
import Target from "../../assets/whyChooseUs/target.svg";
import Book from "../../assets/whyChooseUs/book.svg";

export const WhyChooseUs = () => {
  const items = [
    {
      title: "Rápido",
      description:
        "Aprenda de forma eficiente com conteúdos objetivos e diretos ao ponto.",
      icon: Ray,
    },
    {
      title: "Fácil",
      description:
        "Do zero ao avançado com explicações simples e passo a passo.",
      icon: Book,
    },
    {
      title: "Prático",
      description:
        "Coloque em prática com projetos reais e desenvolva seu portfólio desde o início.",
      icon: Target,
    },
  ];

  return (
    <section className="my-25 m-auto max-w-[1300px]">
      <SessionHeader
        eyebrow="Por que escolher nós"
        title="Rápido, fácil e prático"
      />
      <ul className="flex justify-evenly mt-8">
        {items.map((item, index) => (
          <BenefitCard item={item} key={index} />
        ))}
      </ul>
    </section>
  );
};
