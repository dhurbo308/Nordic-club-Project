import Image from "next/image";
import HomeHero from "./components/sections/HomeHero";
import Luxury from "./components/sections/Luxury";
import Room from "./components/sections/Room";
import ExtraService from "./components/sections/ExtraService";
import Promotional from "./components/sections/Promotional";
import Client from "./components/sections/Client";
import Service from "./components/sections/Service";
import OurNews from "./components/sections/OurNews";
import ContactFrom from "./components/sections/ContactFrom";
import Pattner from "./components/sections/Pattner";
import ExtraBookingForm from "./components/forms/ExtraBookingForm";
import HotelFacilities from "./components/sections/aboutPage/HotelFacilities";


export default function Home() {
  return (
    <div>
    <HomeHero/>
      {/* Tablet view only */}
    <div className="hidden md:block lg:hidden bg-[#F8F5F0] px-3">
    <ExtraBookingForm />
    </div>
    {/* Booking visible only on small screens */}
      <div className="block bg-[#F8F5F0] md:hidden px-3">
        <ExtraBookingForm />
      </div>
    <Luxury/>
    <Room/>
    <ExtraService bgColor="#ffffff"/>
    <Promotional/>
    <HotelFacilities/> 
    <Client/>
    <Service/>
    <OurNews/>
    <ContactFrom showBookingForm={true}/>
    <Pattner/>
    </div>
  );
}
