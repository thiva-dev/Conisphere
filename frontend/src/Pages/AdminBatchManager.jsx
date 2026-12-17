import React, { useState, useEffect } from 'react';
import {
  Calendar, Plus, Edit3, Save, X, Trash2, CheckCircle2,
  RefreshCw, Eye, EyeOff, Sparkles
} from 'lucide-react';
import { fetchAdminBatches, createAdminBatch, updateAdminBatch, deleteAdminBatch } from '../api';

function ordinalDay(day) {
  if (day >= 11 && day <= 13) return `${String(day).padStart(2, '0')}th`;
  const map = { 1: 'st', 2: 'nd', 3: 'rd' };
  return `${String(day).padStart(2, '0')}${map[day % 10] || 'th'}`;
}

function formatReadableRange(startStr, endStr) {
  if (!startStr || !endStr) return '';
  const s = new Date(`${startStr}T00:00:00`);
  const e = new Date(`${endStr}T00:00:00`);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) return '';
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${ordinalDay(s.getDate())} ${months[s.getMonth()]} ${s.getFullYear()} – ${ordinalDay(e.getDate())} ${months[e.getMonth()]} ${e.getFullYear()}`;
}

function addDays(dateStr, days) {
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return '';
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

const emptyNewBatch = {
  course_name: 'NEBOSH IGC',
  batch_type: 'Weekdays',
  schedule_days: 'Weekdays (Mon–Fri)',
  start_date: '',
  end_date: '',
  date_range: '',
  total_seats: 20,
  pre_booked_seats: 0,
  auto_roll: false,
  is_flexible: false,
  display_order: 7,
};

export default function AdminBatchManager() {
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newForm, setNewForm] = useState(emptyNewBatch);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [msg, setMsg] = useState('');

  const loadBatches = () => {
    setLoading(true);
    fetchAdminBatches()
      .then((res) => setBatches(res.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadBatches();
  }, []);

  const flashMsg = (text) => {
    setMsg(text);
    setTimeout(() => setMsg(''), 3000);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await createAdminBatch({
        ...newForm,
        start_date: newForm.start_date || null,
        end_date: newForm.end_date || null,
      });
      setNewForm(emptyNewBatch);
      flashMsg('New batch added successfully!');
      loadBatches();
    } catch {
      alert('Failed to create batch. Please check all fields.');
    }
  };

  const startEdit = (b) => {
    setEditingId(b.id);
    setEditForm({
      course_name: b.course_name,
      batch_type: b.batch_type,
      schedule_days: b.schedule_days,
      start_date: b.start_date || '',
      end_date: b.end_date || '',
      date_range: b.date_range,
      total_seats: b.total_seats,
      pre_booked_seats: b.pre_booked_seats,
      auto_roll: b.auto_roll,
      is_flexible: b.is_flexible,
      display_order: b.display_order,
    });
  };

  const handleSaveEdit = async (id) => {
    try {
      await updateAdminBatch(id, {
        ...editForm,
        start_date: editForm.start_date || null,
        end_date: editForm.end_date || null,
      });
      setEditingId(null);
      flashMsg('Batch updated live!');
      loadBatches();
    } catch {
      alert('Failed to update batch.');
    }
  };

  const toggleField = async (batch, field) => {
    await updateAdminBatch(batch.id, { [field]: !batch[field] });
    loadBatches();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this batch?')) return;
    await deleteAdminBatch(id);
    loadBatches();
  };

  return (
    <div className="space-y-6">
      {msg && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs sm:text-sm font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{msg}</span>
        </div>
      )}

      {/* 1. ADD NEW BATCH FORM */}
      <div className="bg-white border border-[#e4dcf3] rounded-2xl p-5 sm:p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-lg font-bold text-[#211859] flex items-center gap-2">
            <Plus className="w-5 h-5 text-[#a62675]" />
            <span>Add New Batch / Schedule</span>
          </h2>
          <span className="text-xs font-semibold text-slate-500">
            Batches 1–4 auto-roll every Monday (+32 days Fri) when start date passes
          </span>
        </div>

        <form onSubmit={handleCreate} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            required
            value={newForm.course_name}
            onChange={(e) => setNewForm({ ...newForm, course_name: e.target.value })}
            placeholder="Course (e.g. NEBOSH IGC)"
            className="px-3.5 py-2.5 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-xs sm:text-sm"
          />

          <select
            value={newForm.batch_type}
            onChange={(e) => {
              const val = e.target.value;
              const sched =
                val === 'Weekend' ? 'Weekend (Sunday)' : val === 'E-Learning' ? 'E-Learning' : 'Weekdays (Mon–Fri)';
              setNewForm({ ...newForm, batch_type: val, schedule_days: sched });
            }}
            className="px-3.5 py-2.5 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-xs sm:text-sm cursor-pointer"
          >
            <option value="Weekdays">Weekdays</option>
            <option value="Weekend">Weekend</option>
            <option value="E-Learning">E-Learning</option>
          </select>

          <input
            required
            value={newForm.schedule_days}
            onChange={(e) => setNewForm({ ...newForm, schedule_days: e.target.value })}
            placeholder="Schedule Label (e.g. Weekend (Sunday))"
            className="px-3.5 py-2.5 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-xs sm:text-sm"
          />

          <input
            type="number"
            min="1"
            value={newForm.total_seats}
            onChange={(e) => setNewForm({ ...newForm, total_seats: Number(e.target.value) })}
            placeholder="Total Seats (20)"
            className="px-3.5 py-2.5 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-xs sm:text-sm"
          />

          <div>
            <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Start Date</label>
            <input
              type="date"
              value={newForm.start_date}
              onChange={(e) => {
                const s = e.target.value;
                const autoEnd = newForm.batch_type === 'Weekdays' ? addDays(s, 32) : newForm.end_date;
                setNewForm({
                  ...newForm,
                  start_date: s,
                  end_date: autoEnd,
                  date_range: formatReadableRange(s, autoEnd) || newForm.date_range,
                });
              }}
              className="w-full px-3 py-2 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-xs sm:text-sm"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">End Date</label>
            <input
              type="date"
              value={newForm.end_date}
              onChange={(e) => {
                const end = e.target.value;
                setNewForm({
                  ...newForm,
                  end_date: end,
                  date_range: formatReadableRange(newForm.start_date, end) || newForm.date_range,
                });
              }}
              className="w-full px-3 py-2 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-xs sm:text-sm"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Display Date Text</label>
            <input
              required
              value={newForm.date_range}
              onChange={(e) => setNewForm({ ...newForm, date_range: e.target.value })}
              placeholder="e.g. 21st Dec 2026 – 22nd Jan 2027 or Every Month"
              className="w-full px-3.5 py-2 rounded-xl bg-[#faf9fd] border border-[#dcd3ef] text-xs sm:text-sm"
            />
          </div>

          <label className="flex items-center gap-2 text-xs font-semibold text-[#211859] cursor-pointer px-1">
            <input
              type="checkbox"
              checked={newForm.auto_roll}
              onChange={(e) => setNewForm({ ...newForm, auto_roll: e.target.checked })}
              className="accent-[#a62675] w-4 h-4"
            />
            <span>Auto-Roll After Start Date</span>
          </label>

          <label className="flex items-center gap-2 text-xs font-semibold text-[#211859] cursor-pointer px-1">
            <input
              type="checkbox"
              checked={newForm.is_flexible}
              onChange={(e) => setNewForm({ ...newForm, is_flexible: e.target.checked })}
              className="accent-[#a62675] w-4 h-4"
            />
            <span>Flexible (&ldquo;Easy to Book&rdquo;)</span>
          </label>

          <div className="sm:col-span-2 flex justify-end">
            <button
              type="submit"
              className="brand-glow-btn inline-flex items-center justify-center relative overflow-hidden px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Add Batch</span>
            </button>
          </div>
        </form>
      </div>

      {/* 2. ALL BATCHES LIST (MANUAL EDIT FOR ALL 6+ BATCHES) */}
      <div className="bg-white border border-[#e4dcf3] rounded-2xl p-5 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm sm:text-base font-bold text-[#211859]">
            All Batches ({batches.length}) &mdash; Click &ldquo;Edit Dates&rdquo; to Manually Update Any Batch
          </h3>
          <button
            type="button"
            onClick={loadBatches}
            className="px-3 py-1.5 rounded-lg bg-[#f3effa] text-[#211859] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Sync</span>
          </button>
        </div>

        <div className="divide-y divide-[#f0ebf8]">
          {batches.map((b) => {
            const isEditing = editingId === b.id;
            return (
              <div key={b.id} className="py-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-[#211859]">#{b.display_order} {b.course_name}</span>
                      <span className="px-2 py-0.5 rounded-full bg-[#f3effa] text-[#a62675] text-[10.5px] font-bold">
                        {b.batch_type}
                      </span>
                      {b.auto_roll && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10.5px] font-bold border border-indigo-200">
                          <Sparkles className="w-3 h-3" /> Auto-Roll
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      <strong>{b.schedule_days}</strong> &bull; <span className="text-[#a62675] font-semibold">{b.date_range}</span> &bull;{' '}
                      {b.is_flexible ? 'Easy to Book' : `Seats Left: ${b.seats_left}/${b.total_seats}`} &bull; Enquired: {b.enquired_count}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => (isEditing ? setEditingId(null) : startEdit(b))}
                      className="px-3 py-1.5 rounded-lg bg-[#f3effa] hover:bg-[#e5dcf5] text-[#211859] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-[#a62675]" />
                      <span>{isEditing ? 'Close' : 'Edit Dates'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleField(b, 'auto_roll')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        b.auto_roll ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {b.auto_roll ? 'Auto: ON' : 'Manual Only'}
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleField(b, 'is_active')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 cursor-pointer ${
                        b.is_active ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-600'
                      }`}
                    >
                      {b.is_active ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      <span>{b.is_active ? 'Active' : 'Closed'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(b.id)}
                      className="p-2 rounded-lg text-rose-600 bg-rose-50 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* INLINE MANUAL EDIT FORM */}
                {isEditing && (
                  <div className="p-4 rounded-2xl bg-[#faf9fd] border border-[#dcd3ef] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Course</label>
                      <input
                        value={editForm.course_name}
                        onChange={(e) => setEditForm({ ...editForm, course_name: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#dcd3ef] text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Batch Type</label>
                      <select
                        value={editForm.batch_type}
                        onChange={(e) => setEditForm({ ...editForm, batch_type: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#dcd3ef] text-xs"
                      >
                        <option value="Weekdays">Weekdays</option>
                        <option value="Weekend">Weekend</option>
                        <option value="Online">Online</option>
                        <option value="E-Learning">E-Learning</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Schedule Label</label>
                      <input
                        value={editForm.schedule_days}
                        onChange={(e) => setEditForm({ ...editForm, schedule_days: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#dcd3ef] text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Display Order</label>
                      <input
                        type="number"
                        value={editForm.display_order}
                        onChange={(e) => setEditForm({ ...editForm, display_order: Number(e.target.value) })}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#dcd3ef] text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Start Date</label>
                      <input
                        type="date"
                        value={editForm.start_date}
                        onChange={(e) => {
                          const s = e.target.value;
                          const autoEnd = editForm.batch_type === 'Weekdays' ? addDays(s, 32) : editForm.end_date;
                          setEditForm({
                            ...editForm,
                            start_date: s,
                            end_date: autoEnd,
                            date_range: formatReadableRange(s, autoEnd) || editForm.date_range,
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#dcd3ef] text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">End Date</label>
                      <input
                        type="date"
                        value={editForm.end_date}
                        onChange={(e) => {
                          const end = e.target.value;
                          setEditForm({
                            ...editForm,
                            end_date: end,
                            date_range: formatReadableRange(editForm.start_date, end) || editForm.date_range,
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#dcd3ef] text-xs"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Date Range Text</label>
                      <input
                        value={editForm.date_range}
                        onChange={(e) => setEditForm({ ...editForm, date_range: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#a62675]/50 text-xs font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Total Seats</label>
                      <input
                        type="number"
                        value={editForm.total_seats}
                        onChange={(e) => setEditForm({ ...editForm, total_seats: Number(e.target.value) })}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#dcd3ef] text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Pre-Booked Seats</label>
                      <input
                        type="number"
                        value={editForm.pre_booked_seats}
                        onChange={(e) => setEditForm({ ...editForm, pre_booked_seats: Number(e.target.value) })}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#dcd3ef] text-xs"
                      />
                    </div>

                    <div className="sm:col-span-2 flex items-end justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="px-4 py-2 rounded-xl bg-white border border-[#dcd3ef] text-xs font-semibold text-slate-600 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" /> Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveEdit(b.id)}
                        className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Save className="w-3.5 h-3.5" /> Save Changes
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}