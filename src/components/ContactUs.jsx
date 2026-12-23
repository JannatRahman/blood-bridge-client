'use client'
import React from 'react';
import { Card, Button, Input, TextArea, Form, TextField, Label } from '@heroui/react';
import { FiX, FiPhone, FiSend } from 'react-icons/fi';
import { ScrollReveal } from './MotionPrimitives';
import toast from 'react-hot-toast';

export default function ContactUs() {
  return (
    <section className="relative min-h-[90vh] w-full flex items-center justify-center p-6 md:p-12 bg-gradient-to-b from-slate-50 via-white to-rose-50/40 dark:from-slate-950 dark:via-slate-900 dark:to-rose-950/20 overflow-hidden">
      
      {/* Decorative Professional Studio Background Glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-blue-200/40 dark:bg-rose-900/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-orange-100/50 dark:bg-slate-800/30 blur-[120px] pointer-events-none" />

      {/* Main Floating Container */}
      <ScrollReveal className="w-full max-w-5xl">
      <Card 
        className="w-full min-h-[650px] bg-white/70 dark:bg-slate-900/85 backdrop-blur-xl border border-white/40 dark:border-slate-800 shadow-[0_24px_70px_rgba(0,0,0,0.07)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.45)] rounded-[32px] overflow-hidden"
      >
        {/* Compound API Architecture layout container */}
        <Card.Content className="p-0 grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Column: Isometric Floating Visual (5 Cols) */}
          <div className="relative lg:col-span-5 hidden lg:flex flex-col justify-between p-8 bg-gradient-to-b from-neutral-100/50 to-neutral-200/30 dark:from-slate-800/60 dark:to-slate-900/80 border-r border-white/40 dark:border-slate-800 overflow-hidden">
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-95 transition-transform duration-700 hover:scale-105"
              style={{ 
                backgroundImage: "url('/images/contactImage.jpg')",
                backgroundPosition: 'center 45%' 
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-white/20 dark:from-black/30 dark:via-transparent dark:to-black/10 pointer-events-none" />
          </div>

          {/* Right Column: Premium Form Section (7 Cols) */}
          <div className="lg:col-span-7 p-8 md:p-12 lg:p-16 flex flex-col justify-between bg-white/40 dark:bg-slate-900/60 backdrop-blur-md">
            
            {/* Top Action Row */}
            <div className="flex justify-between items-center w-full mb-8">
              {/* Contact Number Pill */}
              <a 
                href="tel:+1234567890" 
                className="group flex items-center gap-2.5 bg-white/80 dark:bg-slate-800 hover:bg-neutral-900 dark:hover:bg-rose-700 border border-neutral-200/50 dark:border-slate-700 hover:border-neutral-900 dark:hover:border-rose-700 px-3.5 py-1.5 rounded-full transition-all duration-300 shadow-sm"
              >
                <FiPhone size={13} className="text-neutral-600 dark:text-slate-300 group-hover:text-white transition-colors" />
                <span className="text-xs font-semibold text-neutral-700 dark:text-slate-200 group-hover:text-white transition-colors">+1 (234) 567-890</span>
              </a>

              {/* Close Button Glass Pill */}
            
            </div>

            {/* Typography Content */}
            <div className="space-y-3 mb-8">
              <h1 className="text-4xl lg:text-5xl font-semibold tracking-tight text-neutral-900 dark:text-slate-100">
                Contact Us
              </h1>
              <p className="text-neutral-500 dark:text-slate-400 text-sm leading-relaxed max-w-md">
                Have questions or need assistance? Reach out to our team — we're here to help you find the right solutions.
              </p>
            </div>

            {/* Premium Capsule Form */}
            <Form
              onSubmit={(e) => {
                e.preventDefault();
                toast.success("Message received! Our team will reach out shortly.");
                e.currentTarget.reset();
              }}
              className="space-y-5"
            >
              
              {/* Name Field */}
              <TextField className="w-full flex flex-col">
                <Label className="text-neutral-700 dark:text-slate-300 text-xs font-semibold mb-1.5">Name</Label>
                <Input
                  type="text"
                  placeholder="Enter your name"
                  variant="secondary"
                  className="w-full bg-white/80 dark:bg-slate-800/90 backdrop-blur-sm border border-neutral-200/60 dark:border-slate-700 hover:border-neutral-300 dark:hover:border-slate-600 focus-within:!border-neutral-950 dark:focus-within:!border-rose-500 transition-all h-11 px-3 rounded-xl shadow-sm text-sm text-neutral-800 dark:text-slate-100 placeholder:text-neutral-400 dark:placeholder:text-slate-500 outline-none"
                />
              </TextField>

              {/* Email Field */}
              <TextField className="w-full flex flex-col" type="email">
                <Label className="text-neutral-700 dark:text-slate-300 text-xs font-semibold mb-1.5">Email</Label>
                <Input
                  placeholder="temp@gmail.com"
                  variant="secondary"
                  className="w-full bg-white/80 dark:bg-slate-800/90 backdrop-blur-sm border border-neutral-200/60 dark:border-slate-700 hover:border-neutral-300 dark:hover:border-slate-600 focus-within:!border-neutral-950 dark:focus-within:!border-rose-500 transition-all h-11 px-3 rounded-xl shadow-sm text-sm text-neutral-800 dark:text-slate-100 placeholder:text-neutral-400 dark:placeholder:text-slate-500 outline-none"
                />
              </TextField>

              {/* Question Field */}
              <TextField className="w-full flex flex-col">
                <Label className="text-neutral-700 dark:text-slate-300 text-xs font-semibold mb-1.5">Your question</Label>
                <TextArea
                  placeholder="Type your message here..."
                  variant="secondary"
                  rows={4}
                  className="w-full bg-white/80 dark:bg-slate-800/90 backdrop-blur-sm border border-neutral-200/60 dark:border-slate-700 hover:border-neutral-300 dark:hover:border-slate-600 focus-within:!border-neutral-950 dark:focus-within:!border-rose-500 transition-all p-3 rounded-xl shadow-sm text-sm text-neutral-800 dark:text-slate-100 placeholder:text-neutral-400 dark:placeholder:text-slate-500 resize-none outline-none"
                />
              </TextField>

              {/* Submit Button */}
              <div className="pt-4">
                <Button 
                  type="submit"
                  size="lg"
                  radius="lg"
                  className="w-full sm:w-auto bg-neutral-950 hover:bg-neutral-800 dark:bg-[#7D0A0A] dark:hover:bg-red-700 text-white font-medium px-8 h-11 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] shadow-md shadow-neutral-950/10 tracking-wide text-xs"
                  endContent={<FiSend size={12} className="opacity-80" />}
                >
                  Send Message
                </Button>
              </div>

            </Form>

          </div>
        </Card.Content>
      </Card>
      </ScrollReveal>
    </section>
  );
}