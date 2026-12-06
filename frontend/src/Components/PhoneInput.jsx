import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { ALL_COUNTRIES } from '../Data/countries';

export default function PhoneInput({
  value = '',
  onChange,
  required = true,
  placeholder = 'Enter your mobile number with Whatsapp',
  inputClassName = '',
}) {
  const [selected, setSelected] = useState(ALL_COUNTRIES[0]); // Default: India (+91)
  const [localDigits, setLocalDigits] = useState('');
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const wrapRef = useRef(null);

  // Parent form reset aana (value === ''), input clear aagum
  useEffect(() => {
    if (!value) {
      setLocalDigits('');
    }
  }, [value]);

  // Outside click detect panni dropdown close pannum
  useEffect(() => {
    const handleOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleNumberChange = (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 15);
    setLocalDigits(digitsOnly);
    onChange(digitsOnly ? `+${selected.dial} ${digitsOnly}` : '');
  };

  const handleCountrySelect = (country) => {
    setSelected(country);
    setOpen(false);
    setSearch('');
    if (localDigits) {
      onChange(`+${country.dial} ${localDigits}`);
    }
  };

  const filteredCountries = ALL_COUNTRIES.filter((c) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      c.iso.toLowerCase().includes(q) ||
      `+${c.dial}`.includes(q)
    );
  });

  return (
    <div ref={wrapRef} className="relative w-full">
      <div
        className={`flex items-center rounded-xl bg-[#faf9fd] border border-[#dcd3ef] focus-within:border-[#a62675] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#a62675]/15 transition-all ${inputClassName}`}
      >
        {/* Left: Flag + Country Dial Code Selector Button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="flex items-center gap-1.5 pl-3 pr-2.5 py-2.5 border-r border-[#dcd3ef] hover:bg-[#f3effa] rounded-l-xl text-xs sm:text-sm font-semibold text-[#211859] shrink-0 cursor-pointer transition-colors"
          aria-label="Select Country Code"
        >
          <img
            src={`https://flagcdn.com/w20/${selected.iso}.png`}
            srcSet={`https://flagcdn.com/w40/${selected.iso}.png 2x`}
            alt={selected.iso.toUpperCase()}
            className="w-5 h-3.5 object-cover rounded-[2px] border border-slate-200 shrink-0"
          />
          <span>+{selected.dial}</span>
          <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>

        {/* Right: Mobile Number Input */}
        <input
          type="tel"
          inputMode="numeric"
          required={required}
          value={localDigits}
          onChange={handleNumberChange}
          placeholder={placeholder}
          className="w-full px-3 py-2.5 bg-transparent text-xs sm:text-sm text-[#211859] placeholder:text-slate-400 focus:outline-none rounded-r-xl"
        />
      </div>

      {/* Country Picker Dropdown */}
      {open && (
        <div className="absolute left-0 top-full mt-1.5 w-full max-w-[300px] bg-white border border-[#dcd3ef] rounded-2xl shadow-2xl z-50 overflow-hidden">
          <div className="p-2 border-b border-[#f0ebf8] bg-[#faf9fd]">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#a62675] absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                autoFocus
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search country or +code..."
                className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-white border border-[#dcd3ef] text-xs text-[#211859] focus:outline-none focus:border-[#a62675]"
              />
            </div>
          </div>

          <div className="max-h-52 overflow-y-auto py-1">
            {filteredCountries.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-4">No country found</p>
            ) : (
              filteredCountries.map((c) => (
                <button
                  key={c.iso}
                  type="button"
                  onClick={() => handleCountrySelect(c)}
                  className={`w-full flex items-center justify-between px-3 py-2 text-left text-xs hover:bg-[#f3effa] transition-colors cursor-pointer ${
                    selected.iso === c.iso ? 'bg-[#f3effa] font-bold text-[#a62675]' : 'text-[#211859]'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={`https://flagcdn.com/w20/${c.iso}.png`}
                      alt={c.iso.toUpperCase()}
                      className="w-5 h-3.5 object-cover rounded-[2px] border border-slate-200 shrink-0"
                    />
                    <span className="truncate">{c.name}</span>
                  </span>
                  <span className="font-semibold text-slate-500 ml-2 shrink-0">+{c.dial}</span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}