import React, { useState, useEffect } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { ChaiQLogo } from './ChaiQLogo';

interface AccessSectionProps {
  selectedMode: 'farmer' | 'buyer';
  onModeChange: (mode: 'farmer' | 'buyer') => void;
  preselectedLot: string | null;
}

export const AccessSection: React.FC<AccessSectionProps> = ({
  selectedMode,
  onModeChange,
  preselectedLot,
}) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [region, setRegion] = useState('Uganda — Rwenzori / Kabarole');
  const [interest, setInterest] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedLot) {
      setInterest(`Sample: ${preselectedLot}`);
      setSubmitted(false);
    }
  }, [preselectedLot]);

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();

    if (trimmedName.length < 2) {
      setError('Enter your name or cooperative.');
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const phoneOk = /^[+\d\s()-]{7,}$/.test(trimmedContact);

    if (!emailOk && !phoneOk) {
      setError('Enter a valid email or phone number.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <section id="access" className="py-16 sm:py-24 bg-[#F9FAF8] border-b border-[#0B1712]/8">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <ChaiQLogo size="lg" tone="dark" />
            <h2
              className="font-sans font-bold text-[#0B1712] tracking-[-0.025em] leading-[1.12] text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)' }}
            >
              Connect with chaiQ.
            </h2>
            <p className="text-base text-[#4B5B51] max-w-[34ch]">
              Join the mobile app rollout or request direct-origin tea samples.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-[#0B1712]/10 p-7 sm:p-9">
              <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F1F4F0] rounded-xl mb-7">
                <button
                  type="button"
                  onClick={() => {
                    onModeChange('farmer');
                    setSubmitted(false);
                    setError('');
                  }}
                  className={`flex-1 py-2.5 px-4 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    selectedMode === 'farmer'
                      ? 'bg-white text-[#0B1712] shadow-xs'
                      : 'text-[#4B5B51] hover:text-[#0B1712]'
                  }`}
                >
                  Mobile App
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onModeChange('buyer');
                    setSubmitted(false);
                    setError('');
                  }}
                  className={`flex-1 py-2.5 px-4 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    selectedMode === 'buyer'
                      ? 'bg-white text-[#0B1712] shadow-xs'
                      : 'text-[#4B5B51] hover:text-[#0B1712]'
                  }`}
                >
                  Sample Inquiry
                </button>
              </div>

              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-11 h-11 rounded-full bg-[#15803D]/10 text-[#15803D] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-sans font-bold text-xl text-[#0B1712]">
                    Request received
                  </h3>
                  <p className="text-sm text-[#4B5B51] max-w-sm mx-auto">
                    We will contact <span className="font-semibold text-[#0B1712]">{name}</span> at{' '}
                    <span className="font-mono-tabular text-[#0B1712]">{contact}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setContact('');
                      setInterest('');
                    }}
                    className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold text-[#0B1712] bg-[#F1F4F0] hover:bg-[#E4EAE2] rounded-lg transition-colors cursor-pointer"
                  >
                    New Request
                  </button>
                </div>
              ) : (
                <form onSubmit={validateAndSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="chaiq-name" className="block text-xs font-medium text-[#37453D] mb-1.5">
                        {selectedMode === 'farmer' ? 'Name or Co-op' : 'Name & Company'}
                      </label>
                      <input
                        id="chaiq-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={selectedMode === 'farmer' ? 'Kabarole Growers' : 'Nordik Tea Co.'}
                        className="w-full px-4 py-3 rounded-lg border border-[#0B1712]/15 bg-[#F9FAF8] text-sm text-[#0B1712] placeholder:text-[#7A887E] focus:outline-none focus:border-[#15803D] focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="chaiq-contact" className="block text-xs font-medium text-[#37453D] mb-1.5">
                        Email or WhatsApp
                      </label>
                      <input
                        id="chaiq-contact"
                        type="text"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="you@domain.com"
                        className="w-full px-4 py-3 rounded-lg border border-[#0B1712]/15 bg-[#F9FAF8] text-sm text-[#0B1712] placeholder:text-[#7A887E] focus:outline-none focus:border-[#15803D] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="chaiq-region" className="block text-xs font-medium text-[#37453D] mb-1.5">
                      Region
                    </label>
                    <select
                      id="chaiq-region"
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-[#0B1712]/15 bg-[#F9FAF8] text-sm text-[#0B1712] focus:outline-none focus:border-[#15803D] focus:bg-white transition-colors"
                    >
                      <option>Uganda — Rwenzori / Kabarole</option>
                      <option>Kenya — Kericho / Nandi Hills</option>
                      <option>Rwanda — Musanze / Virunga</option>
                      <option>Tanzania — Usambara Highlands</option>
                      <option>International Buyer</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="chaiq-notes" className="block text-xs font-medium text-[#37453D] mb-1.5">
                      Notes (Optional)
                    </label>
                    <input
                      id="chaiq-notes"
                      type="text"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      placeholder={
                        selectedMode === 'farmer' ? 'Preferred language or acreage' : 'Tea lot or sample tin'
                      }
                      className="w-full px-4 py-3 rounded-lg border border-[#0B1712]/15 bg-[#F9FAF8] text-sm text-[#0B1712] placeholder:text-[#7A887E] focus:outline-none focus:border-[#15803D] focus:bg-white transition-colors"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                      {error}
                    </p>
                  )}

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#0B1712] hover:bg-[#15803D] rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2"
                    >
                      <span>{selectedMode === 'farmer' ? 'Get App Access' : 'Send Inquiry'}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
