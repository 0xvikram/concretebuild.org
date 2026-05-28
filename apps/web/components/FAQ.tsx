"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./FAQ.module.css";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const faqs: FAQItem[] = [
    {
      question: "How is fractional real estate tokenization legal?",
      answer:
        "Every property tokenized on concreteBuild is held by a dedicated, individual series LLC structure. When you buy a 'Brick' (token), you are purchasing direct membership equity shares in that specific LLC. The LLC legally holds the deed to the property, meaning your token represents real, legally binding fractional equity ownership under US corporate laws.",
    },
    {
      question: "What is the minimum investment amount?",
      answer:
        "Our entry point is just $50 USD. By removing massive bank down payment requirements, loan applications, and brokerage markups, we allow anyone to start building a diversified real estate portfolio with a minimal initial capital layout.",
    },
    {
      question: "How are rental returns calculated and paid?",
      answer:
        "Rental distributions are calculated down to the second based on active lease agreements. The third-party property manager collects monthly rent from tenants, deducts standard operating costs (like insurance and property tax reserves), and deposits the net cash flow into our smart contract. The contract automatically distributes the proceeds to all Brick holders daily.",
    },
    {
      question: "Can I sell my property shares (Bricks) at any time?",
      answer:
        "Yes, absolutely. Traditional real estate is highly illiquid, but concreteBuild features a 24/7 internal secondary market. You can list your Bricks for sale on the order book at market prices, and other investors can buy them instantly. There are no lock-up periods, holding limits, or exit penalty fees.",
    },
    {
      question: "Who takes care of property repairs and tenants?",
      answer:
        "All properties on concreteBuild are managed by professional, vetted third-party property management companies. They handle maintenance requests, lease signatures, tenant background checks, and emergency repairs. As an investor, you enjoy 100% passive income without any landlord responsibilities.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className={`section ${styles.faqSection}`}>
      <div className="bg-grid" />

      <div className={`container ${styles.container}`}>
        <div className={styles.header}>
          <span className="badge badge-brick">FAQ Helpdesk</span>
          <h2>Frequently Asked Questions</h2>
          <p>
            Have questions about legal compliance, rental payouts, or security?
            Read through our primary guides.
          </p>
        </div>

        <div className={styles.accordionContainer}>
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={index}
                className={`${styles.accordionItem} ${isOpen ? styles.isOpen : ""}`}
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className={styles.questionBtn}
                  aria-expanded={isOpen}
                >
                  <span className={styles.questionText}>{faq.question}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className={styles.iconWrapper}
                  >
                    <ChevronDown size={18} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className={styles.answerWrapper}
                    >
                      <p className={styles.answerText}>{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
