import React, { useState, useEffect } from 'react';
import {
  Sparkles, Upload, Calendar, Clock, Save, Trash2,
  CheckCircle2, AlertCircle, Image as ImageIcon
} from 'lucide-react';
import { fetchAdminOffer, saveAdminOffer, deleteAdminOffer } from '../api';

function toLocalDateTimeInput(dateObjOrIso) {
  if (!dateObjOrIso) return '';
  const d = dateObjOrIso instanceof Date ? dateObjOrIso : new Date(dateObjOrIso);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function compressOfferImage(file, callback) {
  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      const maxW = 800;
      const ratio = Math.min(maxW / img.width, 1);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * ratio);
      canvas.height = Math.round(img.height * ratio);
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      callback(canvas.toDataURL('image/webp', 0.88));
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

export default function AdminOfferManager() {
  const [title, setTitle] = useState('Limited-Time Offer');
  const [bannerImage, setBannerImage] = useState('');
  const [startAt, setStartAt] = useState('');
  const [endAt, setEndAt] = useState('');
  const [isActive, setIsActive] = useState(true);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  // Live Preview Countdown Tick inside Admin
  const [previewTick, setPreviewTick] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  const loadOffer = () => {
    setLoading(true);
    fetchAdminOffer()
      .then((res) => {
        const offer = res.data?.offer;
        if (offer) {
          setTitle(offer.title || 'Limited-Time Offer');
          setBannerImage(offer.banner_image || '');
          setStartAt(toLocalDateTimeInput(offer.start_at));
          setEndAt(toLocalDateTimeInput(offer.end_at));
          setIsActive(Boolean(offer.is_active));
        } else {
          // Default: Start Now -> End +7 Days (Zero future-start mistakes!)
          const now = new Date();
          const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
          setStartAt(toLocalDateTimeInput(now));
          setEndAt(toLocalDateTimeInput(nextWeek));
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadOffer();
  }, []);

  useEffect(() => {
    if (!endAt) return;
    const calc = () => {
      const diff = Math.max(0, Math.floor((new Date(endAt).getTime() - Date.now()) / 1000));
      setPreviewTick({
        days: Math.floor(diff / 86400),
        hours: Math.floor((diff % 86400) / 3600),
        mins: Math.floor((diff % 3600) / 60),
        secs: diff % 60,
      });
    };
    calc();
    const t = setInterval(calc, 1000);
    return () => clearInterval(t);
  }, [endAt]);

  const getOfferStatusBadge = () => {
    if (!bannerImage || !startAt || !endAt) {
      return { text: 'Not Configured', cls: 'bg-slate-100 text-slate-600 border-slate-200' };
    }
    if (!isActive) {
      return { text: 'Disabled (Hidden)', cls: 'bg-slate-100 text-slate-600 border-slate-200' };
    }
    const now = Date.now();
    const s = new Date(startAt).getTime();
    const e = new Date(endAt).getTime();
    if (now < s) return { text: 'Scheduled (Future Start)', cls: 'bg-blue-50 text-blue-700 border-blue-200' };
    if (now >= e) return { text: 'Expired (Auto-Hidden)', cls: 'bg-rose-50 text-rose-700 border-rose-200' };
    return { text: 'LIVE NOW ON POPUP', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');

    if (!bannerImage) {
      setError('Please upload an Offer Banner image or paste an image URL.');
      return;
    }
    if (!startAt || !endAt) {
      setError('Please select both Starting and Ending Date & Time.');
      return;
    }
    if (new Date(endAt) <= new Date(startAt)) {
      setError('Ending Date & Time must be after Starting Date & Time.');
      return;
    }

    setSaving(true);
    try {
      await saveAdminOffer({
        title: title.trim() || 'Limited-Time Offer',
        banner_image: bannerImage,
        start_at: new Date(startAt).toISOString(),
        end_at: new Date(endAt).toISOString(),
        is_active: isActive,
      });
      setMsg('Offer Banner & Countdown Timer saved live!');
      loadOffer();
      setTimeout(() => setMsg(''), 3500);
    } catch (err) {
      const detail = err?.response?.data?.non_field_errors?.[0] || 'Failed to save offer banner.';
      setError(detail);
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = async () => {
    try {
      await deleteAdminOffer();
      setBannerImage('');
      const now = new Date();
      setStartAt(toLocalDateTimeInput(now));
      setEndAt(toLocalDateTimeInput(new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)));
      setIsActive(true);
      setMsg('Offer banner removed. Popup will show standard clean form.');
      setTimeout(() => setMsg(''), 3000);
    } catch {
      setError('Failed to remove offer.');
    }
  };

  const statusBadge = getOfferStatusBadge();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

      {/* LEFT: OFFER CONFIGURATION FORM */}
      <div className="lg:col-span-7 bg-white border border-[#e4dcf3] rounded-2xl p-5 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f0ebf8] pb-4">
          <div>
            <h2 className="text-lg font-bold text-[#211859] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#a62675]" />
              <span>Popup Offer Banner &amp; Countdown</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Recommended Banner Size: <strong className="text-[#a62675]">Portrait 4:5 or Square 1:1</strong> (e.g. 800×1000 px) to match popup height cleanly.
            </p>
          </div>

          <span className={`text-[11px] font-bold px-3 py-1 rounded-full border ${statusBadge.cls}`}>
            {statusBadge.text}
          </span>
        </div>

        {msg && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{msg}</span>
          </div>
        )}

        {error && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <p className="text-xs text-slate-500 py-8 text-center">Loading offer settings...</p>
        ) : (
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#211859] mb-1.5">
                Offer Badge Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Limited-Time Offer"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-sm focus:outline-none focus:border-[#a62675]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#211859] mb-1.5">
                Offer Banner Image (Upload or Paste URL)
              </label>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  value={bannerImage.startsWith('data:') ? 'Uploaded Banner Image Ready ✅' : bannerImage}
                  onChange={(e) => setBannerImage(e.target.value)}
                  placeholder="Paste image URL or click Upload ->"
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-xs sm:text-sm focus:outline-none focus:border-[#a62675]"
                />
                <label className="px-4 py-2.5 rounded-xl bg-[#211859] hover:bg-[#a62675] text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors shrink-0">
                  <Upload className="w-4 h-4" />
                  <span>Upload Banner</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) compressOfferImage(file, (dataUrl) => setBannerImage(dataUrl));
                    }}
                  />
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#211859]">
                    <Calendar className="w-3.5 h-3.5 text-[#a62675]" />
                    <span>Start Date &amp; Time</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setStartAt(toLocalDateTimeInput(new Date()))}
                    className="text-[10.5px] font-bold text-[#a62675] hover:underline cursor-pointer"
                  >
                    Set Now
                  </button>
                </div>
                <input
                  type="datetime-local"
                  required
                  value={startAt}
                  onChange={(e) => setStartAt(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-xs sm:text-sm text-[#211859] focus:outline-none focus:border-[#a62675]"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#211859] mb-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#a62675]" />
                  <span>End Date &amp; Time</span>
                </label>
                <input
                  type="datetime-local"
                  required
                  value={endAt}
                  onChange={(e) => setEndAt(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-xs sm:text-sm text-[#211859] focus:outline-none focus:border-[#a62675]"
                />
              </div>
            </div>

            <label className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#f8f7fc] border border-[#e3dbf3] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="w-4 h-4 accent-[#a62675] cursor-pointer"
              />
              <span className="text-xs sm:text-sm font-semibold text-[#211859]">
                Show Offer Banner in Website Popup (within Start &amp; End time)
              </span>
            </label>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleRemove}
                className="px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear / Remove Offer</span>
              </button>

              <button
                type="submit"
                disabled={saving}
                className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold gap-2 cursor-pointer disabled:opacity-60"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? 'Saving...' : 'Save & Publish Offer'}</span>
              </button>
            </div>
          </form>
        )}
      </div>

      {/* RIGHT: EXACT MATCH POPUP LIVE PREVIEW CARD (335px Exact Ratio — Zero Crop!) */}
      <div className="lg:col-span-5 bg-white border border-[#e4dcf3] rounded-2xl p-5 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#211859]">Live Popup Banner Preview</h3>
          <span className="text-[10.5px] font-semibold text-[#a62675]">Exact Popup Ratio</span>
        </div>

        <div
          className="max-w-[335px] mx-auto w-full rounded-2xl p-2.5 flex flex-col gap-2.5 text-white overflow-hidden shadow-lg"
          style={{
            background:
              'radial-gradient(circle at 50% 62%, rgba(166, 38, 117, 0.5) 0%, rgba(33, 24, 89, 0.92) 70%), #0e0929',
          }}
        >
          {/* Full Uncropped Framed Banner Image */}
          <div className="rounded-xl overflow-hidden border border-white/25 bg-white flex items-center justify-center min-h-[240px]">
            {bannerImage ? (
              <img
                src={bannerImage}
                alt="Offer Preview"
                className="w-full h-auto max-h-[405px] object-contain block mx-auto"
              />
            ) : (
              <div className="flex flex-col items-center justify-center p-6 text-center text-[#211859]/60">
                <ImageIcon className="w-10 h-10 text-[#a62675]/75 mb-2" />
                <p className="text-xs font-semibold">Upload Offer Banner to Preview</p>
              </div>
            )}
          </div>

          {/* Matching Countdown Strip Preview */}
          <div className="rounded-xl p-3 bg-[#10092d]/90 border border-white/15 text-center space-y-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/40 text-[10px] font-bold uppercase tracking-widest text-amber-300">
              <Clock className="w-3 h-3" />
              <span>{title || 'Limited-Time Offer'}</span>
            </span>

            <div className="grid grid-cols-4 gap-1.5">
              {['Days', 'Hours', 'Mins', 'Secs'].map((lbl) => (
                <div key={lbl} className="rounded-lg py-1.5 bg-white/10 border border-white/20">
                  <span className="block text-sm font-extrabold text-white leading-none">00</span>
                  <span className="block text-[9px] font-bold uppercase text-amber-300 mt-1">{lbl}</span>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-purple-200">
              {endAt ? (
                <>
                  Offer Ends: <strong className="text-white">{new Date(endAt).toLocaleString()}</strong>
                </>
              ) : (
                'Select Ending Date & Time to preview timer'
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}