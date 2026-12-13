import Reveal from './Reveal';

export default function SectionHeading({ index, eyebrow, title, children, align = 'start', id }) {
  return (
    <Reveal className={`section-heading section-heading--${align}`}>
      <span className="eyebrow"><bdi dir="ltr">{`${index} // ${eyebrow}`}</bdi></span>
      <h2 id={id} className="t-headline-lg">{title}</h2>
      {children && <p className="t-body-lg muted">{children}</p>}
    </Reveal>
  );
}
