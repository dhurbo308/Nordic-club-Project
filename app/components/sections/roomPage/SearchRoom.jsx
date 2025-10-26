import React from "react";
import Container from "../../common/Container";
import { SearchRoomBgColor } from "@/app/constants/colors";
import Flex from "../../common/Flex";
import Heading from "../../common/Heading";
import SmollTitle from "../../common/SmollTitle";
import Image from "next/image";
import calender from "@/public/images/calender.png";
import { BsChevronDown } from "react-icons/bs";
import Title from "../../common/Title";

const SearchRoom = () => {
  return (
    
    <div style={{ backgroundColor: SearchRoomBgColor}} className="lg:py-10 pt-20">
      <Container>
        {/* Titles */}
        <div className="max-w-[820px] mr-5 text-left mb-8">
          <SmollTitle className={'text-[#AB8A62] py-5 pl-1'} smollText={'Availability'}/>
          <Title className="text-black mr-2" titleText="Search Rooms"/> 
        </div>

        {/* Search bar */}
        <form className="w-full mb-15">
          <div className="bg-white shadow-sm p-4 lg:p-5 flex flex-wrap gap-3 items-center">
            {/* Check in */}
            <div className="flex items-center bg-white w-full sm:w-[18%] lg:w-[20%] p-2  transition group">
              <div className="flex-1">
                <label htmlFor="checkin" className="sr-only">Check in</label>
                <input
                  id="checkin"
                  name="checkin"
                  type="date"
                  className="w-full bg-transparent outline-none text-sm lg:text-black placeholder:text-textDark"
                />
              </div>
              <div className="ml-3 hidden lg:block">
                <Image src={calender} alt="calendar" width={22} height={22} />
              </div>
              

            </div>

            {/* Check out */}
            <div className="flex items-center bg-white w-full sm:w-[20%] lg:w-[20%] p-2 rounded transition group">
              <div className="flex-1">
                <label htmlFor="checkout" className="sr-only">Check out</label>
                <input
                  id="checkout"
                  name="checkout"
                  type="date"
                  className="w-full bg-transparent outline-none text-sm lg:text-black placeholder:text-textDark"
                />
              </div>
              <div className="ml-3 hidden lg:block">
                <Image src={calender} alt="calendar" width={22} height={22} />
              </div>
            </div>

            {/* Adults */}
            <div className="bg-white w-full sm:w-[18%] lg:w-[20%] p-2 rounded transition flex items-center">
              <label htmlFor="adults" className="sr-only">Adults</label>
              <select
                id="adults"
                name="adults"
                defaultValue="1"
                className="w-full bg-transparent outline-none text-sm lg:text-black"
              >
                <option value="1">1 Adult</option>
                <option value="2">2 Adults</option>
                <option value="3">3 Adults</option>
                <option value="4">4 Adults</option>
              </select>
              {/* <BsChevronDown className="ml-3 text-lg text-textDark" /> */}
            </div>

            {/* Children */}
            <div className="bg-white w-full sm:w-[18%] lg:w-[20%] p-2 rounded transition flex items-center">
              <label htmlFor="children" className="sr-only">Children</label>
              <select
                id="children"
                name="children"
                className="w-full bg-transparent outline-none text-sm lg:text-black"
              >
                <option selected >Children</option>
                <option value="0" >0 Children</option>
                <option value="1">1 Child</option>
                <option value="2">2 Children</option>
                <option value="3">3 Children</option>
              </select>
              {/* <BsChevronDown className="ml-3 text-lg text-textDark" /> */}
            </div>

            {/* Action button */}
            <div className="w-full sm:w-auto lg:ml-auto">
              <button
                type="submit"
                className="w-full sm:w-auto bg-[#AB8A62] text-white font-condensed uppercase tracking-widest py-3 px-6 hover:opacity-95 transition"
              >
                Check In
              </button>
            </div>
          </div>

        </form>
      </Container>
      </div>
    
  );
};

export default SearchRoom;
