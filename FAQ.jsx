import { useState } from "react";
import "./FAQ.css";

function FAQ() {

  const [activeIndex, setActiveIndex] = useState(null);

  const faqData = [
    {
      question: "What is State in React?",
      answer: "State is used to store and manage data inside a React component."
    },
    {
      question: "Why do we use useState Hook?",
      answer: "The useState Hook helps us create and update state variables in functional components."
    },
    {
      question: "What is Tailwind CSS used for?",
      answer: "Tailwind CSS is used to design responsive and modern user interfaces quickly using utility classes."
    }
  ];

  const handleToggle = (index) => {

    if (activeIndex === index) {
      setActiveIndex(null);
    }

    else {
      setActiveIndex(index);
    }
  };

  return (

    <div className="faq-page">

      <div className="faq-container">

        <h1 className="faq-title">
          FAQ Accordion
        </h1>

        {
          faqData.map((item, index) => (

            <div
              key={index}
              className="faq-item"
            >

              <button
                onClick={() => handleToggle(index)}
                className="faq-button"
              >

                {item.question}

                <span className="faq-icon">
                  {activeIndex === index ? "-" : "+"}
                </span>

              </button>

              {
                activeIndex === index && (

                  <div className="faq-answer">
                    {item.answer}
                  </div>
                )
              }

            </div>
          ))
        }

      </div>

    </div>
  );
}

export default FAQ;