import React from "react";
import SmollTitle from "../../common/SmollTitle";
import Container from "../../common/Container";
import Title from "../../common/Title";

const AboutHero = () => {
  return (
    <div className="bg-[url('/images/RoomAndSuiteHero.png')] bg-cover bg-center bg-no-repeat py-32 md:py-44 lg:py-56">
      <Container>
        <div
          className="
            flex flex-col
            items-center text-center 
            md:items-start md:text-left
            md:pl-12 lg:pl-24 xl:pl-15
          "
        >
          

          {/* Small Subtitle */}
          <SmollTitle
            className="text-white text-lg md:text-base tracking-wider mb-2"
            smollText="Luxury hotel"
          />

          {/* Main Title */}
          <Title
            className="text-white text-5xl md:text-5xl lg:text-[46px] leading-snug"
            titleText="About Us"
          />
        </div>
      </Container>
    </div>
  );
};

export default AboutHero;