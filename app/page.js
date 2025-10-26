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


export default function Home() {
  return (
    <div>
    <HomeHero/>
    <Luxury/>
    <Room/>
    <ExtraService bgColor="#ffffff"/>
    <Promotional/>
    <Client/>
    <Service/>
    <OurNews/>
    <ContactFrom showBookingForm={true}/>
    <Pattner/>
    </div>
  );
}
