'use client'
import React from 'react'
import Link from 'next/link'
import { HoverEffect } from "./ui/card-hover-effect";

function UpcomingWebinars() {

  const featuredWebinars = [
  {
    title: 'Understanding Music Theory',
    description: 'Dive deep into the fundamentals of music theory and enhance your musical skills.',
    slug: 'understanding-music-theory',
    isFeatured: true,
  },
  {
    title: 'Mastering the Art of Guitar',
    description: 'Learn essential guitar techniques and practice methods to become a confident guitarist.',
    slug: 'mastering-guitar-art',
    isFeatured: true,
  },
  {
    title: 'Vocal Training for Beginners',
    description: 'Explore breathing techniques, pitch control, and vocal warm-ups in this beginner-friendly webinar.',
    slug: 'vocal-training-beginners',
    isFeatured: true,
  },
  {
    title: 'Digital Music Production Basics',
    description: 'Step into the world of digital audio workstations and learn how to produce your first track.',
    slug: 'digital-music-production-basics',
    isFeatured: true,
  },
  {
    title: 'Jazz Improvisation Essentials',
    description: 'Discover the art of improvisation and explore jazz scales, phrasing, and rhythm.',
    slug: 'jazz-improvisation-essentials',
    isFeatured: true,
  },
  {
    title: 'Composing for Film and Media',
    description: 'Learn how to score music for films, games, and commercials using cinematic techniques.',
    slug: 'composing-for-film-media',
    isFeatured: true,
  },
  {
    title: 'Building Your First Home Studio',
    description: 'Get practical tips on setting up a professional home studio on a budget.',
    slug: 'building-first-home-studio',
    isFeatured: true,
  },
  {
    title: 'Rhythm and Groove for Drummers',
    description: 'Master foundational grooves, syncopation, and timing with hands-on rhythm exercises.',
    slug: 'rhythm-groove-drummers',
    isFeatured: true,
  },
  {
    title: 'Songwriting Techniques and Tools',
    description: 'Unlock your creativity and learn techniques for crafting meaningful and catchy songs.',
    slug: 'songwriting-techniques-tools',
    isFeatured: true,
  }
];
  
  return (
    <div className="p-12 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center">
            <h2 className="text-base text-teal-600 font-semibold tracking-wide uppercase">FEATURED WEBINARS</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">ENHANCE YOUR MUSICAL JOURNEY</p>
        </div>
        <div className="mt-10">
            <HoverEffect items={featuredWebinars.map(webinar=>(
                {
                    title: webinar.title,
                    description: webinar.description,
                    link: `/webinars/${webinar.slug}`
                }
            ))} />
        </div>
        <div className="mt-10 text-center">
            <Link href={"/courses"}
            className="px-4 py-2 rounded border border-neutral-600 text-neutral-700 bg-white hover:bg-gray-100 transition duration-200"
            >
            View All courses
            </Link>
        </div>
      </div>
    </div>
  )
}

export default UpcomingWebinars
