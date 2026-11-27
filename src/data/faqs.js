// All questions and answers live here. Add or edit items freely.
const faqs = [
  {
    id: 1,
    question: "What is React?",
    answer:
      "React is a JavaScript library for building user interfaces. You describe the screen as small reusable components, and React updates the page efficiently when your data changes.",
  },
  {
    id: 2,
    question: "What is a component?",
    answer:
      "A component is a function that returns a piece of UI. Components can receive data through props, keep their own data in state, and be combined to build full pages.",
  },
  {
    id: 3,
    question: "What is the difference between props and state?",
    answer:
      "Props are values passed into a component by its parent and should not be changed inside it. State is data a component owns and can update, which makes React re-render the component.",
  },
  {
    id: 4,
    question: "What does the useState hook do?",
    answer:
      "useState lets a function component remember a value between renders. It returns the current value and a function to update it, for example const [openId, setOpenId] = useState(null).",
  },
  {
    id: 5,
    question: "Why do list items need a key?",
    answer:
      "A key is a stable, unique id for each item in a list. It helps React match items between renders, so it only updates what actually changed.",
  },
  {
    id: 6,
    question: "How does this accordion close the other questions?",
    answer:
      "The parent component stores only one value: the id of the open question. Clicking a question sets that id, so every other question automatically closes. Clicking the open question again sets it back to null.",
  },
];

export default faqs;
