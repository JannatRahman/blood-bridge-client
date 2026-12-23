import React from 'react';
import DonationCard from "@/components/DonationCard";
import SectionHeader from "@/components/SectionHeader";
import { fetchDonationData } from "@/lib/api/create-request/data";
import { ScrollReveal, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

const LimitedDonationCards = async () => {
  const donations = await fetchDonationData("");
  const limitedDonations = donations ? donations?.slice(0, 6) : [];

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
      <ScrollReveal>
        <SectionHeader
          badge="Urgent Appeals"
          title="Active Blood Donation Requests"
          description="Explore urgent requests from patients needing blood across Bangladesh. Your response can save a life right now."
        />
      </ScrollReveal>

      {limitedDonations.length > 0 ? (
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 justify-items-center">
          {limitedDonations.map((donation) => (
            <StaggerItem key={donation._id} className="w-full flex justify-center">
              <DonationCard
                donation={donation}
              />
            </StaggerItem>
          ))}
        </StaggerGrid>
      ) : (
        <ScrollReveal>
          <div className="card-surface text-center py-16 border-dashed mx-auto max-w-xl px-6">
            <p className="text-base font-semibold text-slate-700 dark:text-slate-200">No active donation requests at the moment</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Check back soon or create a new request if needed.</p>
          </div>
        </ScrollReveal>
      )}
    </section>
  );
};

export default LimitedDonationCards;