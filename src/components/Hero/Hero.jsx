import React from "react";
import { motion } from "motion/react";

import s from "./Hero.module.css";

const titleVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const letterVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const renderAnimatedWords = (text, wordClassName = "") => {
  const words = text.split(" ");

  return words.map((word, wordIndex) => (
    <React.Fragment key={`${word}-${wordIndex}`}>
      <span
        className={wordClassName}
        style={{ display: "inline-block", whiteSpace: "nowrap" }}
      >
        {Array.from(word).map((char, charIndex) => (
          <motion.span
            key={`${char}-${charIndex}`}
            aria-hidden="true"
            variants={letterVariants}
            style={{ display: "inline-block" }}
          >
            {char}
          </motion.span>
        ))}
      </span>
      {wordIndex < words.length - 1 ? " " : null}
    </React.Fragment>
  ));
};

const Hero = () => {
  return (
    <div className="container">
      <div className={s.wrapper}>
        <div>
          <motion.h1
            className={s.title}
            aria-label="Відкрий світ творчості для дитини"
            variants={titleVariants}
            initial="hidden"
            animate="visible"
          >
            {renderAnimatedWords("Відкрий", s.accent)}{" "}
            {renderAnimatedWords("світ творчості для дитини")}
          </motion.h1>

          <h3 className={s.text}>
            Набір діток на групові та індивідуальні заняття:
          </h3>
          <ul className={s.list}>
            <li className={s.item}>Живопис (акварель, гуаш, акрил)</li>
            <li className={s.item}>Фешн ілюстрація</li>
            <li className={s.item}>Ілюстрація в Procreate(на iPad)</li>
          </ul>
        </div>
        <div className={s.button}>
          <a
            className={s.link}
            href="https://t.me/svitlanakorinevska"
            target="_blank"
            rel="noopener noreferrer"
          >
            Записатися зараз
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
