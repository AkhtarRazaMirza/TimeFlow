import { useEffect, useState } from "react";
import type { Timer } from "../utils/types";

const Timmer = () => {
    const [timer, setTimer] = useState<Timer>({
        hour: 0,
        minute: 0,
        second: 0,
    });

    const [running, setRunning] = useState(false);

    // Countdown Logic
    useEffect(() => {
        if (!running) return;

        const interval = setInterval(() => {
            setTimer((prev) => {
                let { hour, minute, second } = prev;

                // Stop timer at 0
                if (hour === 0 && minute === 0 && second === 0) {
                    clearInterval(interval);
                    setRunning(false);
                    return prev;
                }

                // Decrease seconds
                if (second > 0) {
                    second--;
                } else if (minute > 0) {
                    minute--;
                    second = 59;
                } else if (hour > 0) {
                    hour--;
                    minute = 59;
                    second = 59;
                }

                return { hour, minute, second };
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [running]);

    // Format numbers like 01 : 09 : 05
    const formatTime = (value: number) => {
        return value.toString().padStart(2, "0");
    };

    return (
        <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-8">
            {/* Heading */}
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-white tracking-wide">
                    Countdown Timer
                </h1>
            </div>

            {/* Inputs */}
            <div className="grid grid-cols-3 gap-4 mb-8">
                <input
                    type="number"
                    min={0}
                    value={timer.hour}
                    onChange={(e) => {
                        setTimer((prev) => ({
                            ...prev,
                            hour: Math.max(0, Number(e.target.value)),
                        }));
                    }}
                    placeholder="Hour"
                    className="bg-white/10 border border-white/20 text-white placeholder:text-slate-400 rounded-2xl px-4 py-4 outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300 text-center text-lg"
                />

                <input
                    type="number"
                    min={0}
                    max={59}
                    value={timer.minute}
                    onChange={(e) => {
                        setTimer((prev) => ({
                            ...prev,
                            minute: Math.min(
                                59,
                                Math.max(0, Number(e.target.value))
                            ),
                        }));
                    }}
                    placeholder="Minute"
                    className="bg-white/10 border border-white/20 text-white placeholder:text-slate-400 rounded-2xl px-4 py-4 outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300 text-center text-lg"
                />

                <input
                    type="number"
                    min={0}
                    max={59}
                    value={timer.second}
                    onChange={(e) => {
                        setTimer((prev) => ({
                            ...prev,
                            second: Math.min(
                                59,
                                Math.max(0, Number(e.target.value))
                            ),
                        }));
                    }}
                    placeholder="Second"
                    className="bg-white/10 border border-white/20 text-white placeholder:text-slate-400 rounded-2xl px-4 py-4 outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300 text-center text-lg"
                />
            </div>

            {/* Timer Display */}
            <div className="bg-black/30 border border-white/10 rounded-3xl py-8 mb-8 shadow-inner">
                <p className="text-center text-5xl font-bold text-white tracking-widest">
                    {formatTime(timer.hour)} :
                    {" "}
                    {formatTime(timer.minute)} :
                    {" "}
                    {formatTime(timer.second)}
                </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 justify-center">
                {/* Reset */}
                <button
                    className="px-5 py-3 rounded-2xl bg-red-500 hover:bg-red-600 text-white font-semibold shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
                    onClick={() => {
                        setRunning(false);

                        setTimer({
                            hour: 0,
                            minute: 0,
                            second: 0,
                        });
                    }}
                >
                    Reset
                </button>

                {/* Stop */}
                <button
                    className="px-5 py-3 rounded-2xl bg-yellow-500 hover:bg-yellow-600 text-white font-semibold shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
                    onClick={() => setRunning(false)}
                >
                    Stop
                </button>

                {/* Start */}
                <button
                    className="px-5 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-600 text-white font-semibold shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
                    onClick={() => setRunning(true)}
                >
                    Start
                </button>
            </div>
        </div>
    );
};

export default Timmer;