"use client";

import {
  Calendar,
  Clock,
  Heart,
  MapPin,
  Person,
  House,
} from "@gravity-ui/icons";

import DonateModal from "./DonateModal";
import { ScrollReveal } from "./MotionPrimitives";

const CardDetailsPage = ({ donation }) => {
  
  return (
    <div className="max-w-5xl mx-auto">
      <ScrollReveal>
      <div className="bg-white dark:bg-slate-900 dark:border dark:border-slate-800 rounded-3xl shadow-lg overflow-hidden">

        {/* Header */}
        <div className="bg-gradient-to-r from-red-800 via-red-500 to-red-900 dark:from-[#5a0707] dark:via-[#8a1212] dark:to-[#3b0505] p-8 text-white">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div>
              <h1 className="text-3xl font-bold text-white">
                Blood Donation Request
              </h1>

              <p className="text-white/80 mt-2">
                Help save a life by donating blood.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 text-red-800 dark:text-rose-400 px-6 py-4 rounded-2xl dark:border dark:border-slate-700">
              <p className="text-sm font-medium">Blood Group</p>
              <h2 className="text-4xl font-bold text-red-800 dark:text-rose-400">
                {donation?.bloodGroup}
              </h2>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 grid md:grid-cols-2 gap-8 text-slate-800 dark:text-slate-200">
          {/* Recipient Info */}
          <div className="space-y-5">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Recipient Information
            </h2>

            <div className="flex items-center gap-3">
              <Person className="text-red-800 dark:text-rose-400" size={20} />
              <span>{donation?.recipientName}</span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="text-red-800 dark:text-rose-400" size={20} />
              <span>
                {donation?.recipientUpazila},{" "}
                {donation?.hospitalName}</span>
            </div>

            <div className="bg-gray-50 dark:bg-slate-800/80 dark:border dark:border-slate-700 p-4 rounded-xl">
              <p className="text-gray-600 dark:text-slate-400 text-sm mb-1">
                Full Address
              </p>
              <p className="text-slate-800 dark:text-slate-100">{donation?.fullAddress}</p>
            </div>
          </div>

          {/* Donation Info */}
          <div className="space-y-5">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Donation Schedule
            </h2>

            <div className="flex items-center gap-3">
              <Calendar className="text-red-800 dark:text-rose-400" size={20} />
              <span>{donation?.donationDate}</span>
            </div>

            <div className="flex items-center gap-3">
              <Clock className="text-red-800 dark:text-rose-400" size={20} />
              <span>{donation?.donationTime}</span>
            </div>

            <div className="flex items-center gap-3">
              <Heart className="text-red-800 dark:text-rose-400" size={20} />
              <span>{donation?.bloodGroup} Blood Needed</span>
            </div>

            <div>
              <span
                className={`inline-flex px-4 py-2 rounded-full text-sm font-semibold ${donation?.status === "Pending"
                    ? "bg-yellow-100 text-yellow-700 dark:bg-amber-500/15 dark:text-amber-300"
                    : "bg-blue-100 text-blue-700 dark:bg-sky-500/15 dark:text-sky-300"
                  }`}
              >
                {donation?.status}
              </span>
            </div>
          </div>
        </div>

        {/* Message */}
        <div className="px-8 pb-8">
          <div className="bg-red-50 dark:bg-rose-950/30 border border-red-100 dark:border-rose-900/50 rounded-2xl p-5">
            <h3 className="font-bold text-red-800 dark:text-rose-300 mb-2">
              Request Message
            </h3>

            <p className="text-gray-700 dark:text-slate-300">
              {donation?.requestMessage}
            </p>
          </div>
        </div>

        {/* CTA */}
        {donation?.status.toLowerCase() === "pending" && (
          <div className="p-8 border-t border-gray-100 dark:border-slate-800">
            <DonateModal donation={donation} />
          </div>
        )}
      </div>
      </ScrollReveal>
    </div>
  );
};

export default CardDetailsPage;