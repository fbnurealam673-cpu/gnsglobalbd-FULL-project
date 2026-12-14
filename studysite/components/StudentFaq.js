'use client';
import { useState } from 'react';

const faqs = [
  {
    q: 'স্টুডেন্ট ভিসার জন্য কী কী ডকুমেন্ট প্রয়োজন?',
    a: 'ভ্যালিড পাসপোর্ট, অফার লেটার, একাডেমিক সার্টিফিকেট ও ট্রান্সক্রিপ্ট, ব্যাংক স্টেটমেন্ট এবং প্রয়োজনীয় অন্যান্য ডকুমেন্ট লাগে।'
  },
  {
    q: 'অ্যাপ্লিকেশন স্ট্যাটাস কীভাবে ট্র্যাক করব?',
    a: 'আবেদন জমা দেওয়ার পর আপনি একটি ট্র্যাকিং আইডি পাবেন, যা দিয়ে স্টুডেন্ট পোর্টাল থেকে আপডেট দেখা যাবে।'
  },
  {
    q: 'ভিসা বা ইউনিভার্সিটি নিয়ে সরাসরি পরামর্শ কীভাবে নেওয়া যায়?',
    a: 'কন্টাক্ট ফর্ম বা হেল্পলাইন নম্বরের মাধ্যমে যোগাযোগ করলে আমাদের টিম আপনাকে গাইড করবে।'
  }
];

export default function StudentFaq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-12 px-4 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
      <div className="space-y-3">
        {faqs.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={idx} className="border rounded-lg p-4">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full text-left font-semibold flex justify-between items-center"
              >
                <span>{item.q}</span>
                <span>{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen && <p className="mt-3 text-sm opacity-90">{item.a}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
