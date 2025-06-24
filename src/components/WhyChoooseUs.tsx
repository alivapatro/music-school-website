"use client";
import React from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";

const musicSchoolContent = [
  {
    title: "Expert Instructors",
    description: "Learn from seasoned professionals with real-world experience in performing, composing, and teaching. Our instructors are passionate about music and dedicated to nurturing your talent. With personalized attention and structured guidance, they help you grow in both skill and confidence. Their mentorship helps you discover your unique musical voice."
  },
  {
    title: "Comprehensive Curriculum",
    description: "Our courses cover a wide spectrum—from classical training to modern music production. Whether you're a beginner or an advanced student, there's a program tailored for you. We blend theory with hands-on practice to ensure a complete learning experience. The curriculum evolves with trends, keeping your skills industry-relevant."
  },
  {
    title: "Performance Opportunities",
    description: "We offer regular recitals, live shows, and studio sessions to showcase your talent. These platforms build your stage presence and boost your confidence. Collaborate with peers and experience the thrill of performing in front of an audience. Every performance is a step closer to mastering your craft."
  },
  {
    title: "State-of-the-Art Facilities",
    description: "Train in acoustically-treated rooms with top-notch instruments and recording gear. Our modern setup enhances both your practice and production experience. You'll have access to industry-standard tools to bring your ideas to life. A professional environment that inspires creativity and growth."
  },
  {
    title: "Flexible Learning Modes",
    description: "Choose between in-person, online, or hybrid classes based on your convenience. We make quality music education accessible, no matter where you are. Self-paced modules and live sessions ensure a smooth learning journey. Flexibility without compromising on quality."
  },
  {
    title: "Career Support & Guidance",
    description: "Get expert advice on building a career in music—from creating a professional portfolio to audition preparation and music business essentials. We help turn your passion into a profession with confidence. Our mentors are industry veterans who guide you at every step of your musical journey. We also connect students with internship and gig opportunities."
  }
]


function WhyChoooseUs() {
  return (
    <div>
      <StickyScroll content={musicSchoolContent} />
    </div>
  )
}

export default WhyChoooseUs
