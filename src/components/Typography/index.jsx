const TAGS = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  body: "p",
};

const VARIANT_CLASS = {
  h1: "text-[2.4em] leading-[1.3em] font-bold",
  h2: "text-[2.1em] font-bold",
  h3: "text-[1.3em] font-bold",
  body: "text-[1.1em]",
};

export const Typography = ({ variant, children }) => {
  const Component = TAGS[variant] || TAGS.body;
  const className = VARIANT_CLASS[variant] || VARIANT_CLASS.body;

  return <Component className={className}>{children}</Component>;
};
