import { Eyebrow } from "../Eyebrow";
import { Typography } from "../Typography";

export const SessionHeader = ({ eyebrow, title }) => {
  return (
    <div className="flex flex-col gap-3 text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <Typography variant="h2">{title}</Typography>
    </div>
  );
};
