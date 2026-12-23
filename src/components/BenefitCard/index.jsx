import { Typography } from "../Typography";

export const BenefitCard = ({ item }) => {
  return (
    <div className="flex flex-col items-center gap-3 basis-50 text-center">
      <img src={item.icon} alt="" />
      <Typography variant="h3">{item.title}</Typography>
      <Typography variant="body2">{item.description}</Typography>
    </div>
  );
};
