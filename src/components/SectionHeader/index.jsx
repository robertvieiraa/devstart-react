import { Eyebrow } from "../Eyebrow";
import { Typography } from "../Typography";

export const SessionHeader = () => {
  return (
    <div className="flex flex-col gap-3 text-center">
      <Eyebrow>Por que escolher nós</Eyebrow>
      <Typography variant="h2">Rápido, fácil e prático</Typography>
    </div>
  );
};
