// One question row. It does not keep its own open/closed state:
// the parent tells it whether it is open and what to do on click.
function FAQItem({ item, isOpen, onToggle }) {
  const panelId = `faq-panel-${item.id}`;
  const buttonId = `faq-button-${item.id}`;

  return (
    <div className={`faq-item ${isOpen ? "is-open" : ""}`}>
      <h2 className="faq-heading">
        <button
          id={buttonId}
          className="faq-question"
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span>{item.question}</span>
          <span className="faq-icon" aria-hidden="true" />
        </button>
      </h2>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className="faq-panel"
      >
        <div className="faq-panel-inner">
          <p className="faq-answer">{item.answer}</p>
        </div>
      </div>
    </div>
  );
}

export default FAQItem;
