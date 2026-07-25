import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, X, Globe } from "lucide-react";
import enLocale from "./i18n/en.json";
import esLocale from "./i18n/es.json";

export type Language = "en" | "es";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQCategory {
  key: string;
  label: string;
  items: FAQItem[];
}

function getLocaleData(lang: Language) {
  return lang === "es" ? esLocale.faq : enLocale.faq;
}

function AccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="relative group">
      <motion.div
        className={`relative rounded-[30px] border transition-all duration-500 ${
          isOpen
            ? "bg-white/5 border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            : "bg-white/[0.02] border-white/10 hover:border-white/20"
        }`}
      >
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-between px-8 py-6 cursor-pointer text-left"
          aria-expanded={isOpen}
        >
          <span
            className={`text-lg font-bold transition-colors duration-300 pr-4 ${
              isOpen ? "text-white" : "text-white/70"
            }`}
          >
            {item.question}
          </span>

          <div
            className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
              isOpen ? "bg-white text-black" : "bg-white/5 text-white/40"
            }`}
          >
            {isOpen ? (
              <X className="w-5 h-5" strokeWidth={2.5} />
            ) : (
              <ChevronDown className="w-5 h-5" strokeWidth={2.5} />
            )}
          </div>
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="overflow-hidden"
            >
              <div className="px-8 pb-8">
                <p className="text-white/50 text-base leading-relaxed font-light">
                  {item.answer}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function Tabs({
  categories,
  activeIndex,
  onSelect,
}: {
  categories: FAQCategory[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="flex flex-wrap justify-center gap-2 p-1.5 rounded-3xl bg-white/5 border border-white/10">
      {categories.map((cat, i) => (
        <button
          key={cat.key}
          onClick={() => onSelect(i)}
          className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
            activeIndex === i
              ? "bg-white text-black shadow-lg"
              : "text-white/40 hover:text-white/70"
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}

const FAQ: React.FC = () => {
  const [lang, setLang] = useState<Language>("en");
  const [activeTab, setActiveTab] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const dict = getLocaleData(lang);

  const faqCategories: FAQCategory[] = [
    {
      key: "about",
      label: dict.tabs.about,
      items: [
        { question: dict.about.q1, answer: dict.about.a1 },
        { question: dict.about.q2, answer: dict.about.a2 },
        { question: dict.about.q3, answer: dict.about.a3 },
        { question: dict.about.q4, answer: dict.about.a4 },
      ],
    },
    {
      key: "users",
      label: dict.tabs.users,
      items: [
        { question: dict.users.q1, answer: dict.users.a1 },
        { question: dict.users.q2, answer: dict.users.a2 },
        { question: dict.users.q3, answer: dict.users.a3 },
        { question: dict.users.q4, answer: dict.users.a4 },
      ],
    },
    {
      key: "developers",
      label: dict.tabs.developers,
      items: [
        { question: dict.developers.q1, answer: dict.developers.a1 },
        { question: dict.developers.q2, answer: dict.developers.a2 },
        { question: dict.developers.q3, answer: dict.developers.a3 },
        { question: dict.developers.q4, answer: dict.developers.a4 },
      ],
    },
    {
      key: "partners",
      label: dict.tabs.partners,
      items: [
        { question: dict.partners.q1, answer: dict.partners.a1 },
        { question: dict.partners.q2, answer: dict.partners.a2 },
        { question: dict.partners.q3, answer: dict.partners.a3 },
      ],
    },
    {
      key: "general",
      label: dict.tabs.general,
      items: [
        { question: dict.general.q1, answer: dict.general.a1 },
        { question: dict.general.q2, answer: dict.general.a2 },
        { question: dict.general.q3, answer: dict.general.a3 },
        { question: dict.general.q4, answer: dict.general.a4 },
      ],
    },
  ];

  const activeCategory = faqCategories[activeTab] || faqCategories[0];

  return (
    <section className="relative py-32 overflow-hidden bg-black" id="faq">
      <div className="w-full max-w-[90%] mx-auto relative z-10 px-4">
        {/* Language toggle header */}
        <div className="flex justify-end mb-6">
          <button
            onClick={() => setLang(lang === "en" ? "es" : "en")}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/70 hover:text-white hover:border-white/20 transition-all text-xs font-semibold"
            aria-label="Toggle language"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang === "en" ? "Español" : "English"}</span>
          </button>
        </div>

        {/* Section Chrome Header */}
        <div className="text-center mb-16 space-y-6">
          <p className="text-xs font-mono uppercase tracking-widest text-white/40">
            {dict.title}
          </p>
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1]">
            {dict.headline} <br />
            <span className="text-white/40">{dict.headlineHighlight}</span>
          </h2>
          <p className="text-white/50 text-xl max-w-2xl mx-auto font-light">
            {dict.subheadline}
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-14 flex justify-center">
          <Tabs
            categories={faqCategories}
            activeIndex={activeTab}
            onSelect={(i) => {
              setActiveTab(i);
              setOpenIndex(0);
            }}
          />
        </div>

        {/* FAQ Content */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${lang}-${activeTab}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-4"
            >
              {activeCategory.items.map((item, index) => (
                <AccordionItem
                  key={`${activeTab}-${index}`}
                  item={item}
                  isOpen={openIndex === index}
                  onToggle={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
