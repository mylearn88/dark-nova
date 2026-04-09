import { Link } from "react-router-dom";

export default function DailyLessonPlanner() {
  const classes = [
    {
      className: "Class 1",
      subjects: ["Urdu", "English", "G.K", "Islamiat", "Math"],
    },
    {
      className: "Class 2",
      subjects: ["Urdu", "English", "G.K", "Islamiat", "Math"],
    },
    {
      className: "Class 3",
      subjects: ["Urdu", "English", "G.K", "Islamiat", "Math"],
    },
    {
      className: "Class 4",
      subjects: ["Urdu", "English", "Science", "Islamiat", "Math"],
    },
    {
      className: "Class 5",
      subjects: ["Urdu", "English", "Science", "Islamiat", "Math"],
    },
    {
      className: "Class 6",
      subjects: ["Urdu", "English", "Science", "Islamiat", "Math"],
    },
    {
      className: "Class 7",
      subjects: ["Urdu", "English", "Science", "Islamiat", "Math"],
    },
    {
      className: "Class 8",
      subjects: ["Urdu", "English", "Science", "Islamiat", "Math"],
    },
  ];

  return (
    <div className="min-h-screen px-6 py-10 bg-gray-100 dark:bg-slate-900">
      {/* Heading */}
      <h1 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">
        📘 Daily Test
      </h1>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {classes.map((cls, index) => (
          <Link
            key={index}
            // URL me classId aur pehla subject bheja ja raha hai
            to={`/DYL/${cls.className.replace(" ", "").toLowerCase()}/${cls.subjects[0].toLowerCase()}`}
            className="group"
          >
            <div className="h-full rounded-xl border border-slate-700 bg-gradient-to-br from-slate-800 to-slate-900 p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <h2 className="text-2xl font-extrabold text-center text-yellow-400 mb-4 tracking-wide">
                Daily Test
              </h2>

              <h3 className="text-xl font-bold text-center text-white mb-4">
                {cls.className.toUpperCase()}
              </h3>

              <p className="text-center text-sm text-gray-300">
                {cls.subjects.join(" | ")}
              </p>

              <div className="mt-6 text-center">
                <span className="inline-block px-4 py-2 text-sm rounded-full bg-yellow-500 text-slate-900 font-semibold group-hover:bg-yellow-400 transition">
                  View Lessons
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
