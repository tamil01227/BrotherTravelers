import React from 'react';
import { BadgeCheck, Languages, MapPin, MessageCircle, Phone, Quote, Route, ShieldCheck, Star } from 'lucide-react';
import { Language } from '../types/travel';
import { BUSINESS_INFO, TRANSLATIONS } from '../data/travelData';

interface AboutUsPageProps {
  language: Language;
  onOpenBooking: () => void;
}

export const AboutUsPage: React.FC<AboutUsPageProps> = ({ language, onOpenBooking }) => {
  const isTamil = language === 'ta';
  const features = TRANSLATIONS[language].features;
  const reviews = [
    {
      vehicle: 'Force Traveller - 14 Seater',
      response: 'Booked Force Traveller from Brothers Travels for our family outing to Ooty. The van was very spacious, clean, and comfortable for 14 people. Pushback seats and Dual AC made the hill journey very relaxing.',
      name: 'Priya S.',
      location: 'Coimbatore',
    },
    {
      vehicle: 'Force Urbania - 16 Seater',
      response: 'Booked Force Urbania for our corporate trip from Coimbatore. Very premium and spacious vehicle for 16 people. Reclining seats and individual AC louvers were very comfortable.',
      name: 'Divya',
      location: 'Coimbatore',
    },
    {
      vehicle: 'SML Coach - 21 Seater',
      response: 'Booked SML Coach for our college trip from Coimbatore to Valparai. Huge coach, very comfortable 2x2 pushback seats, and great AC. Easily fit 21 people with all our bags.',
      name: 'Vignesh K.',
      location: 'Tiruppur',
    },
    {
      vehicle: 'Toyota Innova - 7 Seater',
      response: 'Booked Toyota Innova from Brothers Travels for Coimbatore to Kodaikanal family holiday. Very comfortable captain seats, good rear AC, and smooth ride in ghat roads.',
      name: 'Suresh P.',
      location: 'Coimbatore',
    },
    {
      vehicle: 'Maruti Ertiga - 7 Seater',
      response: 'Booked Maruti Ertiga for a family trip to Marudhamalai and Isha Yoga Center. Very comfortable for 7 people, good AC, and folding rear seats gave extra luggage space.',
      name: 'Nithya',
      location: 'Coimbatore',
    },
    {
      vehicle: 'Swift Dzire Tour - 4 Seater',
      response: 'Took Dzire Tour from Brothers Travels for Coimbatore to Pollachi. Car was in excellent condition, AC was perfect, and very comfortable for 4 people. Smooth and pleasant journey.',
      name: 'Lakshmi',
      location: 'Coimbatore',
    },
  ];

  return (
    <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <header className="about-reveal relative overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-10 text-white sm:px-10 sm:py-14">
        <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-amber-400/15 blur-3xl" aria-hidden="true" />
        <div className="absolute bottom-0 left-1/3 h-40 w-40 rounded-full bg-sky-500/10 blur-3xl" aria-hidden="true" />
        <div className="relative max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-300">
            {isTamil ? 'எங்கள் பயணச் சேவை' : 'About our travel service'}
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {isTamil
              ? 'கோயம்புத்தூரிலிருந்து நீங்கள் நினைக்கும் பயணத்தைத் திட்டமிடுங்கள்'
              : 'Comfortable journeys, planned around your group'}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-200">
            {isTamil
              ? 'குடும்பச் சுற்றுலா, சிறிய குழுப் பயணம் மற்றும் பெரிய குழுவிற்கு உள்ளூர் மற்றும் வெளியூர் பயணங்களில் BROTHER’S TRAVELS உதவுகிறது.'
              : "BROTHER'S TRAVELS helps families, small groups and larger parties plan local and outstation journeys. We help you explore vehicle options based on your group size and travel needs."}
          </p>
        </div>
      </header>

      <section className="mt-5 grid gap-4 lg:grid-cols-[1.35fr_0.65fr]" aria-labelledby="about-service-title">
        <div className="about-reveal rounded-2xl border border-slate-200 bg-white p-6 sm:p-8" style={{ animationDelay: '100ms' }}>
          <h2 id="about-service-title" className="text-xl font-bold text-slate-950">
            {isTamil ? 'உங்கள் குழுவிற்கு பொருத்தமான வாகனம்' : 'Choose the right vehicle for your journey'}
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
            {isTamil
              ? 'எங்கள் வாகனத் தேர்வுகளில் Swift Dzire Tour, Maruti Ertiga, Toyota Innova, Force Traveller, Force Urbania மற்றும் SML Coach ஆகியவை உள்ளன.'
              : 'Our listed fleet includes the Swift Dzire Tour, Maruti Ertiga, Toyota Innova, Force Traveller, Force Urbania and SML Coach.'}
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
            {isTamil
              ? 'தொடக்க இடம், செல்லும் இடங்கள், தேதிகள் மற்றும் பயணிகள் எண்ணிக்கையை பகிர்ந்து பொருத்தமான விருப்பங்களைப் பேசுங்கள்.'
              : 'Share your pickup point, destinations, dates and passenger count so we can discuss suitable options for your trip.'}
          </p>
        </div>
        <div className="about-reveal rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-8" style={{ animationDelay: '180ms' }}>
          <ShieldCheck className="h-9 w-9 text-amber-700" aria-hidden="true" />
          <h3 className="mt-4 text-lg font-bold text-slate-950">
            {isTamil ? 'நேரடியாக உறுதி செய்யப்படும்' : 'Confirmed for each enquiry'}
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-700">
            {isTamil
              ? 'வாகனக் கிடைக்கும் நிலை, பயண ஏற்பாடுகள் மற்றும் இறுதி விலை உங்கள் வழித்தடத்தைப் பார்த்து நேரடியாக உறுதி செய்யப்படும்.'
              : 'Vehicle availability, trip arrangements and the final quotation are confirmed directly for each enquiry after reviewing your itinerary.'}
          </p>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="about-journey-details">
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-800">
            {isTamil ? 'கோயம்புத்தூரிலிருந்து பயணங்கள்' : 'Travel from Coimbatore'}
          </p>
          <h2 id="about-journey-details" className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {features.heading}
          </h2>
          <p className="mt-2 text-sm text-slate-600">{features.subheading}</p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article className="rounded-2xl border border-slate-200 bg-white p-5">
            <MapPin className="mb-4 h-10 w-10 rounded-xl bg-sky-50 p-2 text-sky-700" aria-hidden="true" />
            <h3 className="mb-2 text-base font-bold text-slate-900">{features.item1Title}</h3>
            <p className="text-sm leading-relaxed text-slate-600">{features.item1Desc}</p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-5">
            <ShieldCheck className="mb-4 h-10 w-10 rounded-xl bg-emerald-50 p-2 text-emerald-700" aria-hidden="true" />
            <h3 className="mb-2 text-base font-bold text-slate-900">{features.item2Title}</h3>
            <p className="text-sm leading-relaxed text-slate-600">{features.item2Desc}</p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-5">
            <MessageCircle className="mb-4 h-10 w-10 rounded-xl bg-amber-50 p-2 text-amber-700" aria-hidden="true" />
            <h3 className="mb-2 text-base font-bold text-slate-900">{features.item3Title}</h3>
            <p className="text-sm leading-relaxed text-slate-600">{features.item3Desc}</p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-5">
            <Route className="mb-4 h-10 w-10 rounded-xl bg-indigo-50 p-2 text-indigo-700" aria-hidden="true" />
            <h3 className="mb-2 text-base font-bold text-slate-900">{features.item4Title}</h3>
            <p className="text-sm leading-relaxed text-slate-600">{features.item4Desc}</p>
          </article>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="about-reviews-title">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-800">
              {isTamil ? 'வாடிக்கையாளர் அனுபவங்கள்' : 'Customer experiences'}
            </p>
            <h2 id="about-reviews-title" className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
              {isTamil ? 'வாகனத்துடன் ஆன பயணக் கருத்துக்கள்' : 'Trusted by travelers across Coimbatore'}
            </h2>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-2" aria-label="5 out of 5 stars">
            <span className="flex text-amber-500" aria-hidden="true">
              {Array.from({ length: 5 }, (_, index) => (
                <Star key={index} className="h-4 w-4" fill="currentColor" />
              ))}
            </span>
            <span className="text-xs font-bold text-slate-800">5/5</span>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <article
              key={`${review.name}-${review.vehicle}`}
              className="about-review-card group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <Quote className="absolute right-5 top-5 h-9 w-9 text-slate-100 transition-transform duration-300 group-hover:scale-110 group-hover:text-amber-100" aria-hidden="true" />
              <div className="relative">
                <p className="pr-10 text-xs font-bold uppercase tracking-wide text-teal-700">{review.vehicle}</p>
                <div className="mt-3 flex text-amber-500" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }, (_, starIndex) => (
                    <Star key={starIndex} className="h-4 w-4" fill="currentColor" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-7 text-slate-700">“{review.response}”</blockquote>
                <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-950 text-xs font-bold text-white">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{review.name}</p>
                    <p className="text-xs text-slate-500">{review.location}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <BadgeCheck className="mb-3 h-6 w-6 text-teal-700" aria-hidden="true" />
          <h2 className="text-lg font-bold text-slate-950">
            {isTamil ? 'உதயம் சான்றிதழ்' : 'Udyam Registration Certificate'}
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {isTamil
              ? 'எங்கள் பயணச் சேவை உதயம் சான்றிதழ் பெற்றுள்ளது.'
              : "BROTHER'S TRAVELS holds an Udyam Registration Certificate."}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <Languages className="mb-3 h-6 w-6 text-sky-700" aria-hidden="true" />
          <h2 className="text-lg font-bold text-slate-950">
            {isTamil ? 'இந்தியில் தொடர்புகொள்ளலாம்' : 'Hindi communication welcome'}
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {isTamil
              ? 'இந்தி பேசும் வாடிக்கையாளர்கள் இந்தியில் எங்களைத் தொடர்புகொள்ளலாம்.'
              : 'Hindi-speaking customers are welcome to contact us in Hindi.'}
          </p>
        </div>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onOpenBooking}
          className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-300"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          {isTamil ? 'பயண விவரங்களுடன் விசாரிக்கவும்' : 'Enquire about a trip'}
        </button>
        <a
          href={`tel:${BUSINESS_INFO.primaryPhone}`}
          className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-100"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          {isTamil ? 'அழைக்க' : 'Call'} {BUSINESS_INFO.primaryPhone}
        </a>
      </div>
    </article>
  );
};
