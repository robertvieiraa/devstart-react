const VARIANT_CLASS = {
  primary: "bg-primaria text-[#fafafa]",
  secondary: "bg-white",
};

export const Button = ({ variant, children }) => {
  const className = VARIANT_CLASS[variant] || VARIANT_CLASS.primary;

  return (
    <button
      className={[
        "py-3 px-[30px] rounded-lg cursor-pointer shadow-md hover:opacity-[.8]",
        className,
      ].join(" ")}
    >
      {children}
    </button>
  );
};
