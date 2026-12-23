import Quotes from "../../assets/testimonials/quotation-marks.svg";
import { Typography } from "../Typography";

export const CardTestimonial = ({ item }) => {
  return (
    <div className="flex flex-col items-start justify-between gap-6 w-100 bg-white rounded-xl p-5 shadow-md">
      <div>
        <img src={Quotes} alt="" className="mb-1" />
        <Typography variant="body2">{item.message}</Typography>
      </div>
      <div className="flex gap-4">
        <img src={item.photo} alt="" className="w-[50px] rounded-[50%]" />
        <div>
          <Typography variant="h6">{item.name}</Typography>
          <Typography variant="body3">{item.occupation}</Typography>
        </div>
      </div>
    </div>
  );
};
