import React, { useEffect, useMemo, useState } from "react";

type Athlete = {
  Athlete_Name: string;
  Total_Points: number[];
};

const App = () => {
  const [data, setData] = useState<Athlete[]>([]);
  const [week, setWeek] = useState<number | "total">("total");

  const getData = async () => {
    const res = await fetch("http://localhost:3000/data");
    const json = await res.json();
    setData(json);
  };

  useEffect(() => {
    getData();
  }, []);

  const getTotal = (points: number[]) =>
    points.reduce((sum, v) => sum + (v ?? 0), 0);

  const rankedData = useMemo(() => {
    return [...data].sort((a, b) => {
      const scoreA =
        week === "total"
          ? getTotal(a.Total_Points)
          : a.Total_Points?.[week] ?? 0;

      const scoreB =
        week === "total"
          ? getTotal(b.Total_Points)
          : b.Total_Points?.[week] ?? 0;

      return scoreB - scoreA;
    });
  }, [data, week]);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-10 flex flex-col items-center">
      <h1 className="text-4xl font-extrabold mb-6">🏆 Leaderboard</h1>

      {/* Controls */}
      <div className="mb-6 flex gap-3">
        <button
          onClick={() => setWeek("total")}
          className={`px-4 py-2 rounded ${
            week === "total" ? "bg-cyan-500 text-black" : "bg-gray-800"
          }`}
        >
          Overall
        </button>

        {[0, 1, 2, 3].map((w) => (
          <button
            key={w}
            onClick={() => setWeek(w)}
            className={`px-4 py-2 rounded ${
              week === w ? "bg-cyan-500 text-black" : "bg-gray-800"
            }`}
          >
            Week {w + 1}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="w-full max-w-4xl bg-gray-900 rounded-xl overflow-hidden">
        <div className="grid grid-cols-3 bg-gray-800 px-6 py-3 text-cyan-300 text-sm font-semibold">
          <span>Rank</span>
          <span className="text-center">Athlete</span>
          <span className="text-center">Points</span>
        </div>

        {rankedData.map((athlete, i) => {
          const points =
            week === "total"
              ? getTotal(athlete.Total_Points)
              : athlete.Total_Points?.[week] ?? 0;

          return (
            <div
              key={i}
              className={`grid grid-cols-3 px-6 py-4 items-center border-t border-gray-800
                ${
                  i === 0
                    ? "bg-yellow-500/10 text-yellow-300 font-bold"
                    : i === 1
                    ? "bg-gray-400/10 text-gray-300 font-bold"
                    : i === 2
                    ? "bg-orange-500/10 text-orange-300 font-bold"
                    : "hover:bg-cyan-500/10"
                }`}
            >
              <span>#{i + 1}</span>
              <span className="text-center">{athlete.Athlete_Name}</span>
              <span className="text-center font-mono">{points}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
