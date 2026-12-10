import React from 'react';
import Timetable from '../components/Timetable';

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-4">

      {/* ── Timetable section ── */}
      <section
        className="rounded-2xl p-4 shadow-sm bg-[#eef1f8] dark:bg-[#151f32] border border-transparent dark:border-slate-800 transition-colors duration-200"
      >
        <Timetable />
      </section>
    </div>
  );
}
