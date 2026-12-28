import section from '../Section.module.css';

export default function SectionHead({ children }) {
  return (
    <div className={section.head}>
      <span className={section.index}>{children}</span>
      <span className={section.rule}></span>
    </div>
  );
}
