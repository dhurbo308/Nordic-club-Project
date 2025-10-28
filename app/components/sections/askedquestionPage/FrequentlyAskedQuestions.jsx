import React from "react";
import Container from "../../common/Container";
import Title from "../../common/Title";
import SmollTitle from "../../common/SmollTitle";
import FaqItem from "../spaPage/FaqItem"; 

const FrequentlyAskedQuestions = () => {
  const faqData = [
    {
      question: "How can I confirm that you have received my reservation?",
      answer: "Lorem ut nisl quam nestibulum ac quam nec odio elementum sceisue the aucan ligula. Orci varius natoque penatibus et magnis dis parturient monte nascete ridiculus mus nellentesque habitant morbine. Donec in quis the pellentesque velit id velit ac arcu posuere blane."
    },
    {
      question: "Up to what age are they considered children?",
      answer: "Lorem ut nisl quam nestibulum ac quam nec odio elementum sceisue the aucan ligula. Orci varius natoque penatibus et magnis dis parturient monte nascete ridiculus mus nellentesque habitant morbine. Donec in quis the pellentesque velit id velit ac arcu posuere blane."
    },
    {
      question: "Do you have any discount code?",
      answer: "Lorem ut nisl quam nestibulum ac quam nec odio elementum sceisue the aucan ligula. Orci varius natoque penatibus et magnis dis parturient monte nascete ridiculus mus nellentesque habitant morbine. Donec in quis the pellentesque velit id velit ac arcu posuere blane."
    },
    {
      question: "How can I get in touch with my hotel?",
      answer: "Lorem ut nisl quam nestibulum ac quam nec odio elementum sceisue the aucan ligula. Orci varius natoque penatibus et magnis dis parturient monte nascete ridiculus mus nellentesque habitant morbine. Donec in quis the pellentesque velit id velit ac arcu posuere blane."
    },
    {
      question: "On the last day, can I leave the room later?",
      answer: "Lorem ut nisl quam nestibulum ac quam nec odio elementum sceisue the aucan ligula. Orci varius natoque penatibus et magnis dis parturient monte nascete ridiculus mus nellentesque habitant morbine. Donec in quis the pellentesque velit id velit ac arcu posuere blane."
    },
    {
      question: "Can I cancel my reservation?",
      answer: "Lorem ut nisl quam nestibulum ac quam nec odio elementum sceisue the aucan ligula. Orci varius natoque penatibus et magnis dis parturient monte nascete ridiculus mus nellentesque habitant morbine. Donec in quis the pellentesque velit id velit ac arcu posuere blane."
    },
    {
      question: "Do you have hotels with a spa?",
      answer: "Lorem ut nisl quam nestibulum ac quam nec odio elementum sceisue the aucan ligula. Orci varius natoque penatibus et magnis dis parturient monte nascete ridiculus mus nellentesque habitant morbine. Donec in quis the pellentesque velit id velit ac arcu posuere blane."
    },
  ];

  return (
    <div className="bg-accent py-24 px-3">
      <Container>
        <SmollTitle className="text-secondary" smollText="F.A.QS" />
        <Title className="text-textDark" titleText="Frequently asked questions" />

        <div className="py-5">
          {faqData.map((item, index) => (
            <FaqItem key={index} question={item.question} answer={item.answer} />
          ))}
        </div>
      </Container>
    </div>
  );
};

export default FrequentlyAskedQuestions;