import { Badge } from "../Badge";
import { Button } from "../Button";
import { Typography } from "../Typography";
import laptopImage from "../../assets/hero/laptop.png";

export const Hero = () => {
  return (
    <section className="grid grid-cols-2 my-25 m-auto max-w-[1300px]">
      <div className="flex flex-col gap-6">
        <Badge>Do zero ao avançado</Badge>
        <Typography variant="h1">
          Aprenda programação
          <br /> de forma prática
        </Typography>
        <Typography>
          Domine HTML, CSS e JavaScript criando projetos reais. Conteúdo direto
          ao ponto, para todos os níveis. Aprenda na prática, com desafios passo
          a passo e construa um portfólio que realmente chama atenção no
          mercado.
        </Typography>
        <div className="flex gap-3">
          <Button>Começar agora</Button>
          <Button variant="secondary">Ver como funciona</Button>
        </div>
      </div>
      <img src={laptopImage} alt="" />
    </section>
  );
};
