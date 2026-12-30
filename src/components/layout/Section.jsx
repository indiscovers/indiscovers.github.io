import Container from './Container.jsx';
import SectionHead from './SectionHead.jsx';

export default function Section({ id, className, index, fullWidth, children }) {
  const content = (
    <>
      <SectionHead>{index}</SectionHead>
      {children}
    </>
  );

  if (fullWidth) {
    return (
      <section id={id} className={className} data-reveal>
        <Container>{content}</Container>
      </section>
    );
  }
  return (
    <Container as="section" id={id} className={className} data-reveal>
      {content}
    </Container>
  );
}
