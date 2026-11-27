import { useState } from "react";
import FAQItem from "./FAQItem.jsx";

// Holds the single piece of state: which question is open (or null).
function Accordion({ items }) {
  const [openId, setOpenId] = useState(null);

  const handleToggle = (id) => {
    // Clicking the open question closes it; clicking another opens
    // that one, which closes the previous one automatically.
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className="accordion">
      {items.map((item) => (
        <FAQItem
          key={item.id}
          item={item}
          isOpen={openId === item.id}
          onToggle={() => handleToggle(item.id)}
        />
      ))}
    </div>
  );
}

export default Accordion;
