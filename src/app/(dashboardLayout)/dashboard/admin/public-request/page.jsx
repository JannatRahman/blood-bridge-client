'use client';

import React, { useState, useEffect } from 'react';
import { Button, Chip } from '@heroui/react';
import { FaFilter, FaEllipsisV, FaRegUser, FaRegEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5000';

// Framer Motion Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04 }
  }
};

const rowVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 120, damping: 14 } },
  exit: { opacity: 0, x: -10, transition: { duration: 0.15 } }
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
};

const AdminPublicRequest = () => {
  const [requests, setRequests] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deletedId, setDeletedId] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [editingRequest, setEditingRequest] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState("All Statuses");

  // Fetch all global donation requests
  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await fetch(`${baseUrl}/api/get-request`);
        if (res.ok) {
          const data = await res.json();
          setRequests(data);
        }
      } catch (error) {
        // console.error("Error fetching blood requests:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchRequests();
  }, []);

  // Filter Logic
  const filteredRequests = requests.filter((req) => {
    if (selectedStatus === "All Statuses") return true;
    const currentStatus = (req.status || "Inprogress").toLowerCase();
    const targetedStatus = selectedStatus.toLowerCase().replace(/\s+/g, '');
    return currentStatus === targetedStatus;
  });

  return (
    <div className="w-full space-y-8 bg-slate-50/50 dark:bg-transparent p-4 sm:p-8 min-h-screen">

      {/* Top Header Section */}
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={fadeUpVariants}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 px-2"
      >
        <div className="space-y-1.5">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-slate-100">
            All <span className="text-rose-600 dark:text-rose-400">Donation Requests</span>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
            Manage public donation activities across the platform.
          </p>
        </div>

        {/* Status Dropdown */}
        <motion.div 
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="flex items-center gap-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-2xl px-4 py-2.5 shadow-sm hover:border-rose-500/30 hover:shadow-md hover:shadow-slate-100/80 dark:hover:shadow-black/30 transition-all cursor-pointer min-w-[170px]"
        >
          <FaFilter className="text-slate-400 text-xs shrink-0" />
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="bg-transparent border-none outline-none cursor-pointer text-slate-700 dark:text-slate-200 font-bold text-xs uppercase tracking-wider w-full"
          >
            <option value="All Statuses" className="dark:bg-slate-900">All Statuses</option>
            <option value="Pending" className="dark:bg-slate-900">Pending</option>
            <option value="Inprogress" className="dark:bg-slate-900">In Progress</option>
            <option value="Done" className="dark:bg-slate-900">Done</option>
            <option value="Cancelled" className="dark:bg-slate-900">Cancelled</option>
          </select>
        </motion.div>
      </motion.div>

      {/* Main Table Wrapper */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className="border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl shadow-slate-100/60 dark:shadow-black/40 rounded-[2rem] overflow-hidden p-2 sm:p-6"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-[11px] font-bold uppercase tracking-widest text-slate-400/90">
                <th className="py-5 px-6 w-16">#</th>
                <th className="py-5 px-6">Participants</th>
                <th className="py-5 px-6">Location</th>
                <th className="py-5 px-6 text-center">Group</th>
                <th className="py-5 px-6 text-center">Status</th>
                <th className="py-5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            
            <motion.tbody 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="divide-y divide-slate-50 dark:divide-slate-800"
            >
              <AnimatePresence mode="popLayout">
                {isLoading ? (
                  // Elegant Skeleton Loading UI
                  [...Array(4)].map((_, idx) => (
                    <tr key={`skeleton-${idx}`} className="animate-pulse">
                      <td className="py-5 px-6"><div className="h-4 bg-slate-100 dark:bg-slate-800 rounded w-4" /></td>
                      <td className="py-5 px-6">
                        <div className="space-y-2">
                          <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded w-32" />
                          <div className="h-3 bg-slate-50 dark:bg-slate-800/60 rounded w-48" />
                        </div>
                      </td>
                      <td className="py-5 px-6"><div className="h-4 bg-slate-100 dark:bg-slate-800 rounded w-24" /></td>
                      <td className="py-5 px-6 text-center"><div className="h-7 bg-slate-100 dark:bg-slate-800 rounded-xl w-10 mx-auto" /></td>
                      <td className="py-5 px-6 text-center"><div className="h-6 bg-slate-100 dark:bg-slate-800 rounded-full w-20 mx-auto" /></td>
                      <td className="py-5 px-6 text-right"><div className="h-8 bg-slate-100 dark:bg-slate-800 rounded-xl w-8 ml-auto" /></td>
                    </tr>
                  ))
                ) : filteredRequests.length > 0 ? (
                  filteredRequests.map((req, index) => (
                    <motion.tr 
                      variants={rowVariants}
                      key={req._id || index}
                      layoutId={req._id}
                      className="hover:bg-slate-50/60 dark:hover:bg-slate-800/50 transition-colors group"
                    >
                      {/* Index Counter */}
                      <td className="py-5 px-6 font-bold text-slate-300 dark:text-slate-600 text-sm">
                        {String(index + 1).padStart(2, '0')}
                      </td>

                      {/* Participant Details */}
                      <td className="py-5 px-6">
                        <div className="flex flex-col space-y-1">
                          <div className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-100">
                            <FaRegUser className="text-slate-400 text-xs shrink-0" />
                            <span>{req.recipientName || "Anonymous user"}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                            <FaRegEnvelope className="text-slate-300 dark:text-slate-500 text-xs shrink-0" />
                            <span>{req.email || "no-email@platform.com"}</span>
                          </div>
                        </div>
                      </td>

                      {/* Location */}
                      <td className="py-5 px-6">
                        <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300">
                          <FaMapMarkerAlt className="text-rose-500 dark:text-rose-400 text-xs shrink-0" />
                          <span>{req.recipientDistrict}</span>
                        </div>
                      </td>

                      {/* Blood Group Badge */}
                      <td className="py-5 px-6 text-center">
                        <span className="inline-flex items-center justify-center w-10 h-8 rounded-xl text-xs font-black bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300 border border-rose-100 dark:border-rose-800/50 shadow-sm shadow-rose-100/50 dark:shadow-none">
                          {req.bloodGroup}
                        </span>
                      </td>

                      {/* Status Badge */}
                      <td className="py-5 px-6 text-center">
                        <Chip
                          size="sm"
                          variant="flat"
                          className={`font-black uppercase text-[9px] tracking-widest px-2.5 py-0.5 border ${
                            req.status?.toLowerCase() === "done"
                              ? "bg-emerald-50 text-emerald-600 border-emerald-200/50 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30"
                              : req.status?.toLowerCase() === "inprogress" || req.status?.toLowerCase() === "pending"
                                ? "bg-sky-50 text-sky-600 border-sky-200/50 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30"
                                : "bg-rose-50 text-rose-500 border-rose-200/50 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30"
                          }`}
                        >
                          • {req.status || "Inprogress"}
                        </Chip>
                      </td>

                      {/* Action Button */}
                      <td className="py-5 px-6 text-right">
                        <div className="flex justify-end">
                          <Button
                            isIconOnly
                            size="sm"
                            className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-100 min-w-0 h-8 w-8 bg-transparent hover:bg-slate-100/80 dark:hover:bg-slate-800 rounded-xl transition-all"
                            onPress={() => { setEditingRequest({ ...req }); setIsModalOpen(true); }}
                          >
                            <FaEllipsisV size={11} />
                          </Button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  // Empty State row
                  <motion.tr 
                    variants={rowVariants}
                    key="empty-state"
                    className="bg-white dark:bg-slate-900"
                  >
                    <td colSpan={6} className="text-slate-400 py-20 text-center font-medium text-sm">
                      No donation requests match this filter.
                    </td>
                  </motion.tr>
                )}
              </AnimatePresence>
            </motion.tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminPublicRequest;