type ISectionHeadingProps = {
  title: string;
  kicker: string;
  titleClassName?: string;
};

const SectionHeading = (props: ISectionHeadingProps) => (
  <>
    <h2
      className={`section-title font-light ${props.titleClassName ?? 'text-4xl'}`}
    >
      {props.title}
    </h2>
    <p className="mt-3.5 mb-11 max-w-2xl text-muted">{props.kicker}</p>
  </>
);

export { SectionHeading };
