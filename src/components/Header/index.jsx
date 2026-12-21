import logo from "../../assets/logo/logo-preta.png";
import { Nav } from "../Nav";

export const Header = () => {
  return (
    <header className="flex justify-between items-center m-auto py-[18px] max-w-[1300px]">
      <img src={logo} alt="" className="w-[150px]" />
      <Nav />
    </header>
  );
};
