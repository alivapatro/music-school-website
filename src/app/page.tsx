import FeaturedCourses from "@/components/FeaturedCourses";
import HeroSection from "@/components/HeroSection";
import Instructors from "@/components/Instructors";
import TestimonialCards from "@/components/TestimonialCards";
import UpcomingWebinars from "@/components/UpcomingWebinars";
import WhyChoooseUs from "@/components/WhyChoooseUs";
import Footer    from "@/components/Footer";
import { main } from "motion/react-client";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-black/ [0.96] antialiased bg-grid-white/[0.02]">
      <h1 className="text-2xl text-center"></h1>
      <HeroSection/>
      <FeaturedCourses />
      <WhyChoooseUs />
      <TestimonialCards />
      < UpcomingWebinars />
      < Instructors />
      <Footer />
    </main>
  );
}
