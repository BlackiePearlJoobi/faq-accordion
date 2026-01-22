interface AccordionProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

const Accordion = ({ question, answer, isOpen, onToggle }: AccordionProps) => {
  const basePath = import.meta.env.BASE_URL;

  return (
    <article className={isOpen ? "open" : ""}>
      <button
        className="accordion-heading"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`panel-${question}`}
        id={`accordion-${question}`}
      >
        <h2>{question}</h2>
        <img
          src={`${basePath}/assets/images/icon-${isOpen ? `minus` : `plus`}.svg`}
          alt=""
          aria-hidden="true"
        ></img>
      </button>
      <p
        id={`panel-${question}`}
        role="region"
        aria-labelledby={`accordion-${question}`}
      >
        {answer}
      </p>
    </article>
  );
};

export default Accordion;
