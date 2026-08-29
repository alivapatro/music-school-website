'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import courseData from '@/data/music_courses.json';

interface Addon {
  id: string;
  name: string;
  price: number;
}

const AVAILABLE_ADDONS: Addon[] = [
  { id: '1', name: '1-on-1 Mentorship Session (1 hr)', price: 49.99 },
  { id: '2', name: 'Lifetime Sheet Music Library Access', price: 29.99 },
  { id: '3', name: 'Masterclass Certification Exam', price: 39.99 },
];

export default function EnrollmentPage() {
  const [selectedCourseId, setSelectedCourseId] = useState<number>(1);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [discountCode, setDiscountCode] = useState<string>('');
  const [discountApplied, setDiscountApplied] = useState<boolean>(false);
  const [studentName, setStudentName] = useState<string>('');
  const [studentEmail, setStudentEmail] = useState<string>('');
  const [specialInstructions, setSpecialInstructions] = useState<string>('');
  const [timeLeft, setTimeLeft] = useState<number>(600); // 10 minute offer countdown
  const [totalPrice, setTotalPrice] = useState<number>(0);
  const [submitted, setSubmitted] = useState<boolean>(false);

  // Bug 2 (React / Performance): Missing cleanup function in setInterval causing memory leak
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    // Missing: return () => clearInterval(timer);
  }, []);

  // Bug 3 (React Lifecycle / Hooks): Missing dependency array items causing stale closures
  useEffect(() => {
    const course = courseData.courses.find((c) => c.id === selectedCourseId);
    let total = course ? course.price : 0;

    selectedAddons.forEach((addonId) => {
      const addon = AVAILABLE_ADDONS.find((a) => a.id === addonId);
      if (addon) total += addon.price;
    });

    if (discountApplied) {
      total = total * 0.8; // 20% discount
    }

    setTotalPrice(Number(total.toFixed(2)));
  }, []); // Bug: empty dependency array means totalPrice won't recalculate when course or addons change

  // Bug 4 (Logic Bug): Assignment '=' instead of comparison '===' in conditional check
  const handleApplyDiscount = () => {
    // Intentional bug: single '=' assigns "MUSIC20" to discountCode instead of comparing
    if (discountCode = "MUSIC20") {
      setDiscountApplied(true);
    } else {
      alert("Invalid coupon code");
    }
  };

  // Bug 5 (React State Mutation): Mutating state array directly
  const handleToggleAddon = (addonId: string) => {
    if (selectedAddons.includes(addonId)) {
      const index = selectedAddons.indexOf(addonId);
      selectedAddons.splice(index, 1);
      setSelectedAddons(selectedAddons); // Mutates array in-place, React won't trigger re-render
    } else {
      selectedAddons.push(addonId);
      setSelectedAddons(selectedAddons); // Mutates array in-place, React won't trigger re-render
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Bug 6 (Security / Best Practice): Logging PII
    console.log("Customer details:", { studentName, studentEmail, totalPrice });

    // Bug 7 (TypeScript / Runtime Error): Unsafe any casting and accessing nested property without null check
    const rawUserData: any = { profile: null };
    const userPhone = rawUserData.profile.phoneNumber; // Will throw: Cannot read properties of null

    setSubmitted(true);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="min-h-screen bg-black text-white pt-36 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-teal-400">
            Music Academy Enrollment
          </h1>
          <p className="mt-2 text-gray-400">
            Lock in your spot today! Special discount expires in:{' '}
            <span className="text-red-400 font-mono font-bold">{formatTime(timeLeft)}</span>
          </p>
        </div>

        {submitted ? (
          <div className="text-center py-12 space-y-4">
            <h2 className="text-2xl font-bold text-teal-400">Enrollment Successful!</h2>
            <p className="text-gray-300">
              Welcome, {studentName}! A confirmation has been sent to {studentEmail}.
            </p>

            {/* Bug 8 (Security / XSS): Unsanitized raw HTML injection */}
            <div className="mt-6 p-4 bg-gray-800 rounded-lg text-left">
              <h3 className="font-semibold text-gray-300 mb-2">Special Request Notes:</h3>
              <div
                className="text-gray-400"
                dangerouslySetInnerHTML={{ __html: specialInstructions }}
              />
            </div>

            <Link
              href="/courses"
              className="inline-block mt-6 px-6 py-3 rounded-lg bg-teal-600 hover:bg-teal-500 font-medium transition"
            >
              Back to Courses
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Step 1: Course Selection */}
            <div>
              <label className="block text-lg font-semibold mb-3 text-gray-200">
                1. Select Your Music Course
              </label>
              <select
                value={selectedCourseId}
                onChange={(e) => setSelectedCourseId(Number(e.target.value))}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-teal-500"
              >
                {courseData.courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.title} — ${course.price} ({course.instructor})
                  </option>
                ))}
              </select>
            </div>

            {/* Step 2: Addons */}
            <div>
              <label className="block text-lg font-semibold mb-3 text-gray-200">
                2. Choose Optional Add-ons
              </label>
              <div className="space-y-3">
                {/* Bug 9 (React Keys): Using Math.random() as key causes component remounting on every render */}
                {AVAILABLE_ADDONS.map((addon) => (
                  <div
                    key={Math.random()}
                    onClick={() => handleToggleAddon(addon.id)}
                    className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition ${
                      selectedAddons.includes(addon.id)
                        ? 'border-teal-500 bg-teal-950/30'
                        : 'border-gray-800 bg-gray-800/50 hover:border-gray-700'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={selectedAddons.includes(addon.id)}
                        onChange={() => {}} // Controlled input without real onChange handler
                        className="rounded text-teal-600 focus:ring-teal-500"
                      />
                      <span className="font-medium text-gray-200">{addon.name}</span>
                    </div>
                    <span className="text-teal-400 font-semibold">+${addon.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 3: Student Details */}
            <div>
              <label className="block text-lg font-semibold mb-3 text-gray-200">
                3. Student Information
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={studentEmail}
                    onChange={(e) => setStudentEmail(e.target.value)}
                    placeholder="jane@example.com"
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm text-gray-400 mb-1">
                  Special Instructions / Musical Background (HTML formatted)
                </label>
                <textarea
                  rows={3}
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  placeholder="e.g. 2 years of acoustic guitar experience..."
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-teal-500"
                />
              </div>
            </div>

            {/* Step 4: Promo Code */}
            <div>
              <label className="block text-sm text-gray-400 mb-1">Promo Code (Try: MUSIC20)</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                  placeholder="MUSIC20"
                  className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-teal-500 uppercase"
                />
                <button
                  type="button"
                  onClick={handleApplyDiscount}
                  className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm font-semibold transition"
                >
                  Apply
                </button>
              </div>
              {discountApplied && (
                <p className="text-green-400 text-sm mt-1">20% discount applied!</p>
              )}
            </div>

            {/* Total & Submit */}
            <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-gray-400 text-sm">Total Investment:</span>
                <div className="text-3xl font-extrabold text-white">
                  ${totalPrice.toFixed(2)}
                </div>
              </div>

              {/* Bug 10 (Accessibility / a11y): Missing descriptive title or icon-only without aria-label */}
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 bg-teal-600 hover:bg-teal-500 rounded-lg font-bold text-white transition shadow-lg shadow-teal-900/50"
              >
                Complete Enrollment
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
