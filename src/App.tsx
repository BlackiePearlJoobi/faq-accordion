import { useState } from "react";
import { faqs } from "./data/faqs";
import Accordion from "./components/Accordion";

function App() {
  const [openIndex, setOpenIndex] = useState<number | null>(null); // stores which accordion is open

  const basePath = import.meta.env.BASE_URL;

  return (
    <div className="wrapper">
      <picture>
        <source
          srcSet={`${basePath}/assets/images/background-pattern-desktop.svg`}
          media="(min-width: 1024px)"
        ></source>
        <img
          src={`${basePath}/assets/images/background-pattern-mobile.svg`}
          alt=""
          aria-hidden="true"
          className="bg-pattern"
        ></img>
      </picture>
      <main>
        <div className="heading">
          <img
            src={`${basePath}/assets/images/icon-star.svg`}
            alt=""
            aria-hidden="true"
            className="logo"
          ></img>
          <h1>FAQs</h1>
        </div>
        <section>
          {faqs.map((item, index) => (
            <div key={index} className="accordion-container">
              <Accordion
                {...item}
                isOpen={openIndex === index}
                onToggle={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              />
              {index < faqs.length - 1 && <hr />}
            </div>
          ))}
        </section>
      </main>
      <footer>
        <div className="attribution">
          Challenge by&nbsp;
          <a
            href="https://www.frontendmentor.io?ref=challenge"
            aria-label="Learn more about challenges on frontendmentor.io"
          >
            Frontend Mentor
          </a>
          . Coded by&nbsp;
          <a
            href="https://www.frontendmentor.io/profile/BlackiePearlJoobi"
            aria-label="Visit BlackiePearlJoobi's developer profile on frontendmentor.io"
          >
            BlackiePearlJoobi
          </a>
          .
        </div>
      </footer>
    </div>
  );
}

export default App;
