export const Badge = ({ children }) => {
  return (
    <div
      className="text-primaria 
    bg-bg-acentuado 
    uppercase 
    rounded-3xl 
    py-2 
    px-4 
    font-bold 
    text-[1em] 
    self-start"
    >
      {children}
    </div>
  );
};
