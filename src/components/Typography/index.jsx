const TAGS = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h6: "h6",
  body1: "p",
  body2: "p",
  body3: "p",
};

const VARIANT_CLASS = {
  h1: "text-[2.4em] leading-[1.3em] font-bold",
  h2: "text-[2.1em] font-bold",
  h3: "text-[1.3em] font-bold",
  h6: "text-[0.9em] font-bold",
  body1: "text-[1.1em]",
  body2: "text-[0.9em] leading-[1.4em]",
  body3: "text-[0.8em] text-primaria font-medium",
};

export const Typography = ({ variant, children }) => {
  const Component = TAGS[variant] || TAGS.body1;
  const className = VARIANT_CLASS[variant] || VARIANT_CLASS.body1;

  return <Component className={className}>{children}</Component>;
};
