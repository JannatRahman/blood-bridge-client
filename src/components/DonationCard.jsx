'use client'

import {
  ArrowRight,
  Person,
  MapPin,
  Calendar,
  Clock,
  Heart,
} from "@gravity-ui/icons";
import Link from "next/link";


export default function DonationCard({ donation }) {

 

  const currentDonation = donation;

  return (
    <div className="group w-full max-w-sm mx-auto bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-md dark:shadow-black/40 hover:shadow-xl hover:border-rose-200/70 dark:hover:border-rose-800/60 transition-all duration-300 ease-out hover:-translate-y-1.5 overflow-hidden">

      {/* Header */}
      <div className="p-5 sm:p-6 bg-gradient-to-br from-rose-50 via-white to-red-50 dark:from-slate-800/90 dark:via-slate-900 dark:to-rose-950/30">

        {/* Blood Group */}
        <div className="flex items-center justify-between mb-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7D0A0A] text-white font-bold text-lg sm:text-xl shadow-sm transition-transform duration-300 group-hover:scale-105">
            <Heart size={18} />
            {currentDonation?.bloodGroup}
          </div>

          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${currentDonation?.status === "Pending"
              ? "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
              : "bg-green-100 text-green-700 dark:bg-emerald-500/15 dark:text-emerald-300"
              }`}
          >
            {currentDonation?.status}
          </span>
        </div>

        {/* Message */}




        {/* Info Section */}
        <div className="mt-5 pt-5 space-y-3">

          <div className="flex items-center gap-3 text-sm text-gray-700 dark:text-slate-300">
            <Person size={16} className="text-red-800 dark:text-rose-400 shrink-0" />
            <span className="truncate">
              {currentDonation?.recipientName}
            </span>
          </div>

          <div className="flex items-center gap-3 text-sm text-gray-700 dark:text-slate-300">
            <MapPin size={16} className="text-red-800 dark:text-rose-400 shrink-0" />
            <span className="truncate">
              {currentDonation?.recipientUpazila},{" "}
              {currentDonation?.recipientDistrict}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-5">

            <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-slate-300">
              <Calendar size={16} className="text-red-800 dark:text-rose-400" />
              <span>{currentDonation?.donationDate}</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-slate-300">
              <Clock size={16} className="text-red-800 dark:text-rose-400" />
              <span>{currentDonation?.donationTime}</span>
            </div>

          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 sm:p-5 border-t border-gray-100 dark:border-slate-800">
        <Link href={`/requests/${currentDonation._id}`}>
          <button className="w-full flex items-center justify-between px-5 py-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/50 hover:bg-[#7D0A0A] dark:hover:bg-[#7D0A0A] text-[#7D0A0A] dark:text-rose-200 hover:text-white dark:hover:text-white font-bold text-sm transition-all duration-300 active:scale-[0.98] cursor-pointer shadow-sm group/btn">
            <span>View Details & Donate</span>
            <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-[#7D0A0A] text-white group-hover/btn:bg-white group-hover/btn:text-[#7D0A0A] group-hover/btn:translate-x-0.5 transition-all duration-300">
              <ArrowRight size={16} />
            </div>
          </button>
        </Link>
      </div>

      
    </div>
  );
}