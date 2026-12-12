import React from 'react';
import { ImperialCorner, GoldDivider } from './Ornaments';
import { useLanguage } from '../context/LanguageContext';

const familyGroups = [
  [
    'Lt. Sheetal Das Chawla & Baby Chawla',
    'Chander Chawla & Sadhana Chawla',
    'Inder Chawla & Veena Chawla',
  ],
  [
    'Govindlal Kukreja & Rajibai Kukreja',
    'Dilip Ahuja & Hema Ahuja',
    'Ajit Tekwani & Anita Tekwani',
  ],
  [
    'Sanjay Khatri & Kavita Khatri',
    'Deepak Chawla & Vineeta Chawla',
    'Namdev Ahuja & Deepti Ahuja',
    'Girish Katariya & Vanshika Katariya',
  ],
];

const youngerFamily = 'Sakshi, Rahul, Bhoomi, Mahi, Divyam, Sami & Rheo 🐶';

export const WelcomeSection: React.FC = () => {
  const { isHindi } = useLanguage();

  return (
    <section className="py-16 sm:py-20 px-4 max-w-5xl mx-auto relative text-center">
      <div className="mb-10">
        <p className="font-script text-2xl sm:text-3xl text-[var(--text-primary)] py-0.5">
          {isHindi ? 'Eager to Welcome You' : 'दर्शनाभिलाषी'}
        </p>
        <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-gold-gradient tracking-wider uppercase mt-2 pt-1 pb-1 inline-block leading-snug">
          {isHindi ? 'दर्शनाभिलाषी' : 'Eager to Welcome You'}
        </h2>
        <GoldDivider variant="imperial" className="max-w-xs mx-auto my-4" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-center">
        {familyGroups.map((group, index) => (
          <div key={index} className="relative rounded-2xl p-5 sm:p-6 royal-midnight-card border border-[var(--accent-gold)]/25">
            <ImperialCorner position="top-left" size={25} />
            <ImperialCorner position="bottom-right" size={25} />
            <div className="space-y-4">
              {group.map((pair, pairIndex) => (
                <p key={pairIndex} className="font-serif-luxury text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  {pair}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="relative mt-6 rounded-2xl p-6 sm:p-7 royal-midnight-card border border-[var(--accent-gold)]/25 max-w-4xl mx-auto">
        <ImperialCorner position="top-left" size={25} />
        <ImperialCorner position="bottom-right" size={25} />
        <p className="font-script text-xl sm:text-2xl text-[var(--accent-gold-light)] mb-3">
          {isHindi ? 'स्नेह सहित' : 'With Love'}
        </p>
        <p className="font-serif-luxury text-sm sm:text-base leading-loose text-[var(--text-secondary)]">
          {youngerFamily}
        </p>
      </div>
    </section>
  );
};
