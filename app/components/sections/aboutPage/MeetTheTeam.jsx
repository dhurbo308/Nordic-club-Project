"use client";

import React from "react";
import Container from "../../common/Container";
import teamImage1 from "@/public/images/teamImage1.png";
import teamImage2 from "@/public/images/teamImage2.png";
import teamImage3 from "@/public/images/teamImage3.png";
import teamImage4 from "@/public/images/teamImage4.png";
import teamImage5 from "@/public/images/teamImage5.png";
import teamImage6 from "@/public/images/teamImage6.png";
import Image from "next/image";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import SmollTitle from "../../common/SmollTitle";
import Title from "../../common/Title";

const MeetTheTeam = () => {
  const allMembers = [
    {
      name: "Team Member 1",
      image: teamImage1,
      instagram: "https://instagram.com/",
      facebook: "https://facebook.com/",
      tiktok: "https://tiktok.com/",
      email: "member1@example.com",
    },
    {
      name: "Team Member 2",
      image: teamImage2,
      instagram: "https://instagram.com/",
      facebook: "https://facebook.com/",
      tiktok: "https://tiktok.com/",
      email: "member2@example.com",
    },
    {
      name: "Team Member 3",
      image: teamImage3,
      instagram: "https://instagram.com/",
      facebook: "https://facebook.com/",
      tiktok: "https://tiktok.com/",
      email: "member3@example.com",
    },
    {
      name: "Team Member 4",
      image: teamImage4,
      instagram: "https://instagram.com/",
      facebook: "https://facebook.com/",
      tiktok: "https://tiktok.com/",
      email: "member4@example.com",
    },
    {
      name: "Team Member 5",
      image: teamImage5,
      instagram: "https://instagram.com/",
      facebook: "https://facebook.com/",
      tiktok: "https://tiktok.com/",
      email: "member5@example.com",
    },
    {
      name: "Team Member 6",
      image: teamImage6,
      instagram: "https://instagram.com/",
      facebook: "https://facebook.com/",
      tiktok: "https://tiktok.com/",
      email: "member6@example.com",
    },
  ];

  return (
    <div className="bg-[#F8F5F0] py-20">
      <Container>
        <div
          className="
            flex flex-col
            items-center text-center
            md:items-start md:text-left
            md:pl-12 lg:pb-10 xl:pl-15
          "
        >
          

          {/* Small Subtitle */}
          <SmollTitle
            className="text-black/50 text-lg md:text-base tracking-wider mb-2"
            smollText="Professionals"
          />

          {/* Main Title */}
          <Title
            className="text-black text-5xl md:text-5xl lg:text-[46px] leading-snug"
            titleText="Meet the team"
          />
        </div>

        <Swiper
          modules={[Pagination]}
          spaceBetween={30}
          slidesPerView={3}
          pagination={{ clickable: true }}
          loop={true}
          speed={600}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {allMembers.map((member, index) => (
            <SwiperSlide key={index}>
              <div className="relative overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 group">
                <Image
                  src={member.image}
                  alt={member.name}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  placeholder="blur"
                />

                {/* Overlay */}
                <div
                  className="
                    absolute inset-0 
                    bg-black/30 
                    flex flex-col items-center justify-end 
                    pb-5
                    transition-all duration-500
                    opacity-100 sm:opacity-0 sm:group-hover:opacity-100
                  "
                >
                  <p className="text-white font-semibold text-lg mb-3">
                    {member.name}
                  </p>

                  <div className="flex gap-4 mb-2">
                    <a
                      href={member.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-pink-500 transition-colors duration-300"
                    >
                      <FaInstagram size={20} />
                    </a>
                    <a
                      href={member.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-blue-500 transition-colors duration-300"
                    >
                      <FaFacebookF size={20} />
                    </a>
                    <a
                      href={member.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-black transition-colors duration-300"
                    >
                      <FaTiktok size={20} />
                    </a>
                  </div>

                  <a
                    href={`mailto:${member.email}`}
                    className="text-white text-sm hover:text-yellow-400 transition-colors duration-300"
                  >
                    {member.email}
                  </a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </div>
  );
};

export default MeetTheTeam;
