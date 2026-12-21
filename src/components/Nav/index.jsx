import { LinkHeader } from "../LinkHeader";
import { LoginButton } from "../LoginButton";

export const Nav = () => {
  return (
    <nav className="flex items-center gap-6">
      <LinkHeader>Sobre</LinkHeader>
      <LinkHeader>Cursos</LinkHeader>
      <LinkHeader>Depoimentos</LinkHeader>
      <LinkHeader>Contato</LinkHeader>
      <LoginButton/>
    </nav>
  );
};
