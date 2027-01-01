/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Section 6: Wedding RSVP (Split Section: Torn Parchment Left, #F6E6CD Right)
 * 
 * Layout Architecture:
 * - Section Background: #F6E6CD (warm sand/beige tone matching Section 3).
 * - Left 50% (Desktop) / Top (Mobile): Authentic torn parchment paper section background
 *   with royal letterhead, wax seal crest, and wedding invitation heading.
 * - Right 50% (Desktop) / Bottom (Mobile): #F6E6CD background with boxed form fields
 *   (Full Name, Attending Yes/No, Message).
 * - Exactly same split layout as the Note section, reversed.
 * - Zero unnecessary emojis.
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { useLanguage } from '../context/LanguageContext.jsx';
import { submitRsvp } from '../services/api.js';
import { validateGuestName } from '../services/security.js';
import { Send, CheckCircle2, AlertCircle, Minus, Plus, Users } from 'lucide-react';

export default function RSVPSection() {
  const { t } = useLanguage();

  const [fullName, setFullName] = useState('');
  const [guestCount, setGuestCount] = useState(0);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const decrementGuests = () => {
    setErrorMsg('');
    setGuestCount((prev) => Math.max(0, prev - 1));
  };

  const incrementGuests = () => {
    setErrorMsg('');
    setGuestCount((prev) => Math.min(10, prev + 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Security validation against script injection, HTML tags, and invalid length
    const validation = validateGuestName(fullName);
    if (!validation.valid) {
      setErrorMsg(validation.error || 'Please enter a valid full name.');
      return;
    }

    // Guest count validation (valid range 0 to 10)
    if (!Number.isInteger(guestCount) || guestCount < 0 || guestCount > 10) {
      setErrorMsg('Please select a valid guest count.');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    try {
      await submitRsvp({
        name: validation.sanitized,
        attending: guestCount > 0,
        guests: guestCount,
        message: '',
      });

      setIsSuccess(true);

      // Subtle celebration confetti
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#FDE08A', '#C43A6B', '#FFFDF8'],
      });
    } catch (err) {
      console.error('RSVP submit error:', err);
      setErrorMsg(t.rsvp?.errorNotice || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFullName('');
    setGuestCount(0);
    setErrorMsg('');
    setIsSuccess(false);
  };

  return (
    <section id="rsvp" className="scroll-mt-14 relative w-full overflow-hidden bg-[#F6E6CD]">

      {/* ============================================================== */}
      {/* 1. DESKTOP LEFT 50% TORN PARCHMENT SECTION BACKGROUND          */}
      {/* Mirror reverse of the Note section: paper covers the left side  */}
      {/* with its torn deckled edge overlapping past 50% onto #F6E6CD   */}
      {/* ============================================================== */}
      <div className="hidden lg:block absolute -top-1 -bottom-1 left-0 right-[calc(50%-1.5rem)] z-0 overflow-hidden pointer-events-none select-none">
        <img
          src="/images/parchment-desktop-torn.png"
          alt="Torn Parchment Background"
          className="w-full h-full object-cover object-left scale-x-[-1] select-none filter drop-shadow-[0_8px_24px_rgba(40,25,14,0.18)]"
        />
      </div>

      {/* ============================================================== */}
      {/* 2. SPLIT SECTION CONTENT GRID (2 Equal Columns on Desktop)     */}
      {/* ============================================================== */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 relative z-10">

        {/* ============================================================== */}
        {/* LEFT COLUMN: THE HEADING & LETTERHEAD (Torn Parchment)         */}
        {/* ============================================================== */}
        <div className="relative w-full flex flex-col justify-center items-center lg:items-end pt-12 sm:pt-16 lg:pt-24 pb-10 sm:pb-14 lg:pb-24 px-6 sm:px-10 lg:px-12 xl:px-16">

          {/* Mobile Parchment Background for Left Column */}
          <div className="lg:hidden absolute -top-1 inset-x-0 -bottom-1 z-0 overflow-hidden pointer-events-none select-none">
            <img
              src="/images/parchment-mobile-torn.png"
              alt="Torn Parchment Background"
              className="w-full h-full object-cover object-center select-none"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md xl:max-w-lg lg:mr-4 xl:mr-10 text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            {/* D&S Monogram Crest */}
            <div className="w-14 h-14 sm:w-16 sm:h-16 mb-2.5 filter drop-shadow-[0_2px_8px_rgba(255,255,255,0.65)]">
              <img
                src="/new/ds-monogram.png"
                alt="Dhriti & Soham Monogram"
                className="w-full h-full object-contain select-none"
              />
            </div>

            <h2 className="font-lora text-2xl sm:text-3xl lg:text-4xl text-[#2B1B12] mt-1 font-medium tracking-wide">
              {t.rsvp?.title || 'We invite you to join our celebration!'}
            </h2>

            <div className="w-12 h-0.5 bg-[#B8860B] my-3 rounded-full mx-auto lg:mx-0 shadow-xs" />

            <p className="font-vibes italic text-2xl sm:text-[26px] text-[#C43A6B] tracking-wide">
              our forever begins
            </p>
          </motion.div>
        </div>

        {/* ============================================================== */}
        {/* RIGHT COLUMN: THE FORM (Boxed Fields on #F6E6CD)               */}
        {/* Note: pb-32 on mobile gives dedicated clearance above the     */}
        {/* floating bottom navigation dock (which sits at fixed bottom-3) */}
        {/* ============================================================== */}
        <div className="w-full pt-8 sm:pt-12 lg:pt-24 pb-32 sm:pb-28 lg:pb-24 px-6 sm:px-10 lg:px-12 xl:px-16 flex flex-col justify-center items-center lg:items-start">
          <div className="w-full max-w-md xl:max-w-lg lg:ml-4 xl:ml-10">

            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5 font-josefin w-full"
                >
                  {/* FIELD 1: Full Name (Boxed Input) */}
                  <div>
                    <label className="text-xs font-bold uppercase tracking-[0.22em] text-[#7A5229] block mb-1.5">
                      {t.rsvp?.nameLabel || 'Full Name'} <span className="text-[#C43A6B]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={80}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t.rsvp?.namePlaceholder || 'Your name on our guestlist...'}
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-[#D4AF37]/50 bg-[#FFFDF8] text-sm sm:text-base text-[#2B1B12] placeholder-[#A08872]/60 focus:outline-none focus:border-[#C43A6B] focus:ring-2 focus:ring-[#C43A6B]/20 focus:bg-white transition-all shadow-xs"
                    />
                  </div>

                  {/* FIELD 2: Guest Count Stepper (0 to 10) */}
                  <div>
                    <label className="text-xs font-bold uppercase tracking-[0.22em] text-[#7A5229] block mb-2">
                      {t.rsvp?.guestLabel || 'Guest Count'} <span className="text-[#C43A6B]">*</span>
                    </label>
                    <div className="w-full min-h-[54px] px-3 py-2 rounded-xl border border-[#D4AF37]/50 bg-[#FFFDF8] shadow-xs flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 text-[#5C4028]">
                        <Users className="w-4 h-4 text-[#C43A6B] shrink-0" />
                        <span className="text-xs sm:text-sm font-medium">
                          Number of Guests
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={decrementGuests}
                          disabled={guestCount <= 0}
                          aria-label="Decrease guest count"
                          className="w-11 h-11 rounded-lg border border-[#D4AF37]/50 bg-[#FAF5EB] hover:bg-[#FCE8F0] hover:border-[#C43A6B] disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center text-[#2B1B12] transition-colors cursor-pointer active:scale-95"
                        >
                          <Minus className="w-4 h-4" />
                        </button>

                        <span
                          aria-live="polite"
                          className="min-w-[2.25rem] text-center font-lora font-bold text-lg sm:text-xl text-[#2B1B12] select-none"
                        >
                          {guestCount}
                        </span>

                        <button
                          type="button"
                          onClick={incrementGuests}
                          disabled={guestCount >= 10}
                          aria-label="Increase guest count"
                          className="w-11 h-11 rounded-lg border border-[#D4AF37]/50 bg-[#FAF5EB] hover:bg-[#FCE8F0] hover:border-[#C43A6B] disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center text-[#2B1B12] transition-colors cursor-pointer active:scale-95"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Error Notice */}
                  {errorMsg && (
                    <div className="p-3 rounded-lg bg-rose-50 border border-rose-300 text-xs text-rose-800 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="pt-1 pb-4 md:pb-0">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full min-h-[50px] sm:min-h-[52px] rounded-xl bg-[#2B1B12] hover:bg-[#3D2517] disabled:opacity-60 text-[#FDE08A] hover:text-white font-josefin text-xs sm:text-sm font-bold tracking-[0.22em] uppercase border border-[#D4AF37]/60 shadow-md transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <span>{t.rsvp?.submitting || 'Submitting...'}</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-[#FDE08A]" />
                          <span>{t.rsvp?.submit || 'Confirm your presence'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                /* ============================================================== */
                /* SUCCESS CONFIRMATION                                           */
                /* ============================================================== */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-6 text-center lg:text-left flex flex-col items-center lg:items-start font-josefin w-full"
                >
                  <div className="w-12 h-12 rounded-full border-2 border-[#B8860B] flex items-center justify-center mb-3 text-[#C43A6B] bg-[#FFFDF8] shadow-xs">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>

                  <h3 className="font-lora font-bold text-2xl sm:text-3xl text-[#2B1B12]">
                    {t.rsvp?.successTitle || 'RSVP Received'}
                  </h3>

                  <p className="font-vibes italic text-2xl sm:text-[26px] text-[#C43A6B] mt-0.5">
                    Dhriti &amp; Soham
                  </p>

                  <div className="w-12 h-0.5 bg-[#B8860B] my-2 rounded-full shadow-xs" />

                  <p className="text-xs sm:text-sm text-[#5C4028] max-w-sm mt-1 leading-relaxed">
                    {guestCount > 0
                      ? 'We are delighted and look forward to celebrating with you in Mumbai.'
                      : 'Thank you for letting us know. You will be missed.'}
                  </p>

                  <div className="mt-4 p-4 rounded-xl border border-[#D4AF37]/50 bg-[#FFFDF8] shadow-xs w-full max-w-sm text-xs text-[#2B1B12] flex items-center justify-between">
                    <span className="font-bold">{fullName}</span>
                    <span className={`px-2.5 py-0.5 rounded-full font-semibold ${guestCount > 0 ? 'bg-[#FCE8F0] text-[#C43A6B]' : 'bg-[#EFE7DC] text-[#5C4028]'}`}>
                      {guestCount} {guestCount === 1 ? 'Guest' : 'Guests'}
                    </span>
                  </div>

                  <button
                    onClick={resetForm}
                    className="mt-5 pb-4 md:pb-0 text-xs font-semibold text-[#7A5229] hover:text-[#2B1B12] underline cursor-pointer"
                  >
                    Submit another response
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>
    </section>
  );
}
