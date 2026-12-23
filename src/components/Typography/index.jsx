const TAGS = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  body1: "p",
  body2: "p",
};

const VARIANT_CLASS = {
  h1: "text-[2.4em] leading-[1.3em] font-bold",
  h2: "text-[2.1em] font-bold",
  h3: "text-[1.3em] font-bold",
  body1: "text-[1.1em]",
  body2: "text-[0.9em] leading-[1.4em]",
};

export const Typography = ({ variant, children }) => {
  const Component = TAGS[variant] || TAGS.body1;
  const className = VARIANT_CLASS[variant] || VARIANT_CLASS.body1;

  return <Component className={className}>{children}</Component>;
};
