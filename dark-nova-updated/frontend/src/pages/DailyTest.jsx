import React, { useEffect, useState } from 'react';
import { FaFilePdf, FaCalendarAlt } from 'react-icons/fa';
import { api } from '../admin/api';

const DailyTest = () => {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTests = async () => {
      try {
        const res = await api.get('/api/daily-test');
        setTests(res.data);
      } catch (e) {
        console.error(e);
        setError('Failed to load daily tests');
      } finally {
        setLoading(false);
      }
    };

    fetchTests();
  }, []);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-8 dark:text-white">
        Daily Tests
      </h1>

      {loading ? (
        <div className="text-center py-10 dark:text-white">Loading tests...</div>
      ) : error ? (
        <div className="text-center py-10 text-red-500">{error}</div>
      ) : tests.length === 0 ? (
        <div className="text-center py-10 text-gray-500 dark:text-gray-400">
          No daily tests available at the moment.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tests.map(test => (
            <div key={test._id} className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition duration-300 border border-gray-100 dark:border-slate-700">
              <div className="flex items-start justify-between mb-4">
                <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full">
                  <FaFilePdf className="text-2xl text-red-600 dark:text-blue-300" />
                </div>
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-1">
                  <FaCalendarAlt />
                  {new Date(test.date).toLocaleDateString()}
                </span>
              </div>

              <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white line-clamp-2">
                {test.title}
              </h3>

              <p className="text-gray-600 dark:text-gray-300 mb-6 text-sm">
                Click below to view the test PDF for this date.
              </p>

              <a
                href={test.pdfLink}
                target="_blank"
                rel="noreferrer"
                className="block w-full text-center bg-red-600 hover:bg-gray-700 text-white font-semibold py-2.5 rounded-lg transition"
              >
                View / Download PDF
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DailyTest;
