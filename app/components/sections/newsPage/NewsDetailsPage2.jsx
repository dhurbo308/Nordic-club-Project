"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "../../common/Container";
import Title from "../../common/Title";
import Peragrap from "../../common/Peragrap";
import SmollTitle from "../../common/SmollTitle";
import { CiSearch } from "react-icons/ci";
import Heading from "../../common/Heading";

import roomOne from "@/public/images/serviceOne.png";
import roomTwo from "@/public/images/serviceTwo.png";
import roomThree from "@/public/images/roomFour.png";
import recent1 from "@/public/images/serviceOne.png";
import recent2 from "@/public/images/serviceTwo.png";
import recent3 from "@/public/images/roomFour.png";

const posts = [
  {
    id: 1,
    title: "Historic restaurant renovated",
    category: "Restaurant",
    date: "Dec 02",
    description:
      "Hotel potenti fringilla pretium ipsum non blandit. Vivamus eget nisi non mi iaculis iaculis imperie quiseros sevin elentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis enesta mauris suscipit mis nec est aliquam, a tincidunt eros iacu suscipit risus eu ullamcorper fauibu.",
    image: roomOne,
  },
  {
    id: 2,
    title: "Benefits of Spa Treatments",
    category: "Spa Center",
    date: "Dec 04",
    description:
      "Hotel potenti fringilla pretium ipsum non blandit. Vivamus eget nisi non mi iaculis iaculis imperie quiseros sevin elentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis enesta mauris suscipit mis nec est aliquam, a tincidunt eros iacu suscipit risus eu ullamcorper fauibu.",
    image: roomTwo,
  },
  {
    id: 3,
    title: "Retro Lighting Design in The Hotels",
    category: "Hotel Design",
    date: "Dec 04",
    description:
      "Hotel potenti fringilla pretium ipsum non blandit. Vivamus eget nisi non mi iaculis iaculis imperie quiseros sevin elentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis enesta mauris suscipit mis nec est aliquam, a tincidunt eros iacu suscipit risus eu ullamcorper fauibu.",
    image: roomThree,
  },
];

const recentPosts = [
  {
    id: 1,
    title: "Historic restaurant renovated",
    image: recent1,
  },
  {
    id: 2,
    title: "Benefits of Spa Treatments",
    image: recent2,
  },
  {
    id: 3,
    title: "Retro Lighting Design in The Hotels",
    image: recent3,
  },
];

const archives = ["December 2025", "November 2025", "October 2025"];

const categories = ["Restaurant", "Hotel Design", "Spa Center"];

const tags = ["Restaurant", "Hotel", "Spa", "Health Club", "Luxury Hotel"];

const NewsDetailsPage2 = () => {
  return (
    <section className="py-16 bg-[#f8f8f8]">
      <Container>
        {/*  Responsive Layout: Desktop 3-col (2 + 1), Tablet 2-col, Mobile 1-col */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[70%_30%] gap-10">
          {/* ================= LEFT CONTENT AREA ================= */}
          <div className="flex flex-col gap-10">
            {posts.map((post) => (
              <div
                key={post.id}
                className="bg-white shadow-sm overflow-hidden"
              >
                {/* Post Image */}
                <div className="relative">
                  <Image
                    src={post.image}
                    alt={post.title}
                    className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-transparent text-white px-3 py-1 text-sm shadow-md">
                    <span className="block leading-tight">{post.date}</span>
                  </div>
                </div>

                {/* Post Content */}
                <div className="p-6 bg-transparent">
                    <SmollTitle className="text-primary " smollText={post.category}/>
                  
                  <Title
                    className=" text-black mb-3 hover:text-primary"
                    titleText={post.title}
                  />
                  <Peragrap
                    className="text-gray-600 mb-4 leading-relaxed"
                    peraText={post.description}
                  />
                  <Link
                    href="#"
                    className="inline-block bg-[#AB8A62] font-condensed text-white text-sm  uppercase px-5 py-2 hover:bg-black/90 transition"
                  >
                    Read More
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* ================= RIGHT SIDEBAR AREA ================= */}
          <aside className="space-y-10">
            {/* Search Box */}
            <div className="bg-primary/10 p-6 ">
              <input
                type="text"
                placeholder="Type here ..."
                className="w-full bg-white border border-gray-200  px-4 py-2 text-sm text-black/50 focus:outline-none focus:ring-1 focus:ring-white placeholder:text-black/50"
              
              />
            </div>

            {/* Recent Posts */}
            <div className="bg-primary/10 p-6 ">
              
              <Heading
              className="text-3xl text-textDark font-gilda py-5"
              text="Recent Posts"
              as="h4"
            />
              <div className="space-y-4">
                {recentPosts.map((post) => (
                  <div
                    key={post.id}
                    className="flex items-center gap-4 hover:text-[#AB8A62] transition"
                  >
                    <Image
                      src={post.image}
                      alt={post.title}
                      className="w-16 h-16 object-cover"
                    />
                    <Link href="#">
                    <Peragrap
                    className="text-gray-600 text-sm text-[#555] hover:text-[#AB8A62] leading-snug"
                    peraText={post.title}
                  />
                  </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Archives */}
            <div className="bg-primary/10 p-6 ">
              <Heading
              className="text-3xl text-textDark font-gilda py-5"
              text="Archives"
              as="h4"
            />
              <ul className="space-y-2">
                {archives.map((item, idx) => (
                  <li key={idx}>
                    <Link
                      href="#"
                      className="text-sm text-[#555] hover:text-[#AB8A62] transition"
                    >
                        <Peragrap
                        className="text-gray-600 text-sm text-[#555] hover:text-[#AB8A62] leading-snug"
                        peraText={item}
                       />
                      
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories */}
            <div className="bg-primary/10 p-6 ">
              <Heading
              className="text-3xl text-textDark font-gilda py-5"
              text="Categories"
              as="h4"
            />
              <ul className="space-y-2">
                {categories.map((cat, idx) => (
                  <li key={idx}>
                    <Link
                      href="#"
                      className="text-sm text-[#555] hover:text-[#AB8A62] transition"
                    >
                        <Peragrap
                        className="text-gray-600 text-sm text-[#555] hover:text-[#AB8A62] leading-snug"
                        peraText={cat}
                       />
                      
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags */}
            <div className="bg-primary/10 p-6 ">
              <Heading
              className="text-3xl text-textDark font-gilda py-5"
              text="Tags"
              as="h4"
            />
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-sm border border-gray-300 text-[#555] px-3 py-1 bg-white hover:bg-[#AB8A62] hover:text-white transition"
                  >
                    <Peragrap
                        className="text-gray-600 text-sm text-[#555] hover:text-white leading-snug"
                        peraText={tag}
                       />
                    
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
};

export default NewsDetailsPage2;
