import { useParams } from "react-router-dom";
import { useState, useMemo } from "react";

export default function SubjectLessons() {
  const { classId } = useParams();

  // ===================== DATA =====================
  const allData = {
    Eaglish: [
      {
        month: "1st Month",
        weeks: [
          {
            week: "1st Week",
            lessons: [
              {
                title: "1st Week Day 1",
                pdf: "https://drive.google.com/file/d/1D334OAxJwqS-pbgiFf7FVfCAYjYuYVo_/view?usp=sharing",
                 thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRhUlXCh7YPvKIVLmTaE89HXao3giQVZTMxw&sl",
              },
              {
                title: "1st Week Day 2",
                pdf: "https://drive.google.com/file/d/1cB0mrEMdAs70rP-qLOlmhA3C3OH8HnoC/view",
              },
               {
                title: "1st Week Day 3",
                pdf: "https://drive.google.com/file/d/1F_5KcyTJc9Ps2Uh9I5yR07M7qLeTJs1E/view",
              },
               {
                title: "1st Week Day 4",
                pdf: "https://drive.google.com/file/d/1ERKVOENXXdm0vXKqJONJeqHuW_IjYGqL/view",
              },
               {
                title: "1st Week Day 5",
                pdf: "https://drive.google.com/file/d/1x3DWCQfepLg-bIGuhs_a7mI22EzO36yD/view",
              },
               {
                title: "1st Week Day 6",
                pdf: "https://drive.google.com/file/d/1NNeL7c4G-WoojBiv35Lg_mHAU2lJflV-/view",
              },
              

            ],
          },
          {
            week: "2nd Week",
            lessons: [
              { title: "2nd Week Day 1", pdf: "https://drive.google.com/file/d/1wQeBz4VyKzX1rMG4SUcFhKbNQIrWqsgn/view" },
              { title: "2nd Week Day 2", pdf: "https://drive.google.com/file/d/1IHBoOn8u1wLxSjAD9P-xJy6TrtTYuDqB/view?usp=sharing" },
              { title: "2nd Week Day 3", pdf: "https://drive.google.com/file/d/1AAmsnaK1jbxGkIOHT6zT0GXWQY0-BiBv/view?usp=sharing" },
              { title: "2nd Week Day 4", pdf: "https://drive.google.com/file/d/1E-P3JUthN0Td5rkfeWUXhdZopGUffLsP/view?usp=sharing" },
              { title: "2nd Week Day 5", pdf: "https://drive.google.com/file/d/1KuXP5B2rOr_qkEHkuoQ6bx6cKcvQJlu7/view?usp=sharing" },
               { title: "2nd Week Day 6", pdf: "https://drive.google.com/file/d/1Kv2ozg5NQiIzBWARQc5kpoju9XzWJykk/view?usp=sharing" },
            ],
            
          },
            {
            week: "3rd Week",
            lessons: [
              { title: "3rd Week Day 1", pdf: "https://drive.google.com/drive/folders/1xBZoUvR0EoLtkQVGQy5sJ8we-uVdJU8-" },
              { title: "3rd Week Day 2", pdf: "https://drive.google.com/drive/folders/1xBZoUvR0EoLtkQVGQy5sJ8we-uVdJU8-" },
              { title: "3rd Week Day 3", pdf: "https://drive.google.com/drive/folders/1xBZoUvR0EoLtkQVGQy5sJ8we-uVdJU8-" },
              { title: "3rd Week Day 4", pdf: "https://drive.google.com/drive/folders/1xBZoUvR0EoLtkQVGQy5sJ8we-uVdJU8-" },
              { title: "3rd Week Day 5", pdf: "https://drive.google.com/drive/folders/1xBZoUvR0EoLtkQVGQy5sJ8we-uVdJU8-" },
               { title: "3rd Week Day 6", pdf: "https://drive.google.com/drive/folders/1xBZoUvR0EoLtkQVGQy5sJ8we-uVdJU8-" },
            ],
            
          },
           {
            week: "4th Week",
            lessons: [
              { title: "4th Week Day 1", pdf: "https://drive.google.com/drive/folders/1xBZoUvR0EoLtkQVGQy5sJ8we-uVdJU8-" },
              { title: "4th Week Day 2", pdf: "https://drive.google.com/drive/folders/1xBZoUvR0EoLtkQVGQy5sJ8we-uVdJU8-" },
              { title: "4th Week Day 3", pdf: "https://drive.google.com/drive/folders/1xBZoUvR0EoLtkQVGQy5sJ8we-uVdJU8-" },
              { title: "4th Week Day 4", pdf: "https://drive.google.com/drive/folders/1xBZoUvR0EoLtkQVGQy5sJ8we-uVdJU8-" },
              { title: "4th Week Day 5", pdf: "https://drive.google.com/drive/folders/1xBZoUvR0EoLtkQVGQy5sJ8we-uVdJU8-" },
               { title: "4th Week Day 6", pdf: "https://drive.google.com/drive/folders/1xBZoUvR0EoLtkQVGQy5sJ8we-uVdJU8-" },
            ],
            
          },
        ],
      },
      { month: "2nd Month", weeks: [] },
      { month: "3rd Month", weeks: [] },
      { month: "4th Month", weeks: [] },
      { month: "5th Month", weeks: [] },
      { month: "6th Month", weeks: [] },
      { month: "7th Month", weeks: [] },
      { month: "8th Month", weeks: [] },
    ],
    math: [
      /* for example*/
      { month: "1st Month", weeks: [] },
      { month: "2nd Month", weeks: [] },
    ],
    // add more subjects here…
  };

  const subjects = Object.keys(allData);

  // ===================== STATE =====================
  const [selectedSubject, setSelectedSubject] = useState(subjects[0]);
  const [selectedMonth, setSelectedMonth] = useState(
    allData[subjects[0]][0]?.month || ""
  );
  const [selectedWeek, setSelectedWeek] = useState(
    allData[subjects[0]][0]?.weeks[0]?.week || ""
  );

  // ===================== MEMO =====================
  const monthsForSelectedSubject = useMemo(() => {
    return allData[selectedSubject] || [];
  }, [selectedSubject]);

  const weeksForSelectedMonth = useMemo(() => {
    const month = monthsForSelectedSubject.find(
      (m) => m.month === selectedMonth
    );
    return month ? month.weeks : [];
  }, [selectedSubject, selectedMonth]);

  const lessonsForSelectedWeek = useMemo(() => {
    const month = monthsForSelectedSubject.find(
      (m) => m.month === selectedMonth
    );
    if (!month) return [];
    const week = month.weeks.find((w) => w.week === selectedWeek);
    return week ? week.lessons : [];
  }, [selectedSubject, selectedMonth, selectedWeek]);

  // ===================== HANDLERS =====================
  const onSubjectChange = (e) => {
    const subject = e.target.value;
    setSelectedSubject(subject);

    const firstMonth = allData[subject][0]?.month || "";
    setSelectedMonth(firstMonth);

    const firstWeek =
      allData[subject][0]?.weeks[0]?.week || "";
    setSelectedWeek(firstWeek);
  };

  const onMonthChange = (e) => {
    const month = e.target.value;
    setSelectedMonth(month);

    const firstWeek =
      monthsForSelectedSubject.find((m) => m.month === month)
        ?.weeks[0]?.week || "";
    setSelectedWeek(firstWeek);
  };

  // ===================== UI =====================
  return (
    <div className="min-h-screen p-6 dark:bg-slate-900">
      <h1 className="text-2xl font-bold text-white mb-6">
        {classId?.toUpperCase()} DLP Lessons
      </h1>

      {/* Subject Dropdown */}
      <div className="mb-4">
        <label className="block mb-1 text-gray-300 font-semibold">
          Select Subject:
        </label>
        <select
          value={selectedSubject}
          onChange={onSubjectChange}
          className="bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-white"
        >
          {subjects.map((subj) => (
            <option key={subj} value={subj}>
              {subj.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      {/* Month Dropdown */}
      <div className="mb-4">
        <label className="block mb-1 text-gray-300 font-semibold">
          Select Month:
        </label>
        <select
          value={selectedMonth}
          onChange={onMonthChange}
          className="bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-white"
        >
          {monthsForSelectedSubject.map(({ month }) => (
            <option key={month} value={month}>
              {month}
            </option>
          ))}
        </select>
      </div>

      {/* Week Tabs */}
      <div className="flex space-x-3 overflow-x-auto mb-6">
        {weeksForSelectedMonth.map(({ week }) => (
          <button
            key={week}
            onClick={() => setSelectedWeek(week)}
            className={`whitespace-nowrap px-4 py-2 rounded-md font-semibold ${
              week === selectedWeek
                ? "bg-yellow-500 text-slate-900"
                : "bg-slate-800 text-gray-300"
            }`}
          >
            {week}
          </button>
        ))}
      </div>

      {/* Lessons Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {lessonsForSelectedWeek.length === 0 && (
          <p className="text-gray-400 col-span-full text-center">
            No lessons available
          </p>
        )}

        {lessonsForSelectedWeek.map(({ title, pdf }, idx) => (
          <a
            key={idx}
            href={pdf || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white dark:bg-slate-800 rounded-lg shadow p-4"
          >
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {title}
            </h3>
            <p className="text-sm text-blue-500 mt-2">Open PDF</p>
          </a>
        ))}
      </div>
    </div>
  );
}
