import { useState, useEffect } from "react";
import type { Timer } from "../utils/types";

function StopWatch() {
    const [timer, setTimer] = useState<Timer>({
        hour: 0,
        minute: 0,
        second: 0,
    });

    const [running, setRunning] = useState(false);

    // Stopwatch Logic
    useEffect(() => {
        if (!running) return;

        const interval = setInterval(() => {
            setTimer((prev) => {
                let { hour, minute, second } = prev;

                // Increase seconds
                second++;

                // Convert seconds to minutes
                if (second === 60) {
                    second = 0;
                    minute++;
                }

                // Convert minutes to hours
                if (minute === 60) {
                    minute = 0;
                    hour++;
                }

                return {
                    hour,
                    minute,
                    second,
                };
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [running]);

    // Format Time
    const formatTime = (value: number) => {
        return value.toString().padStart(2, "0");
    };

    return (
        <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-8 flex flex-col justify-around">
            {/* Heading */}
            <div className="text-center mb-8">
                <h2 className="text-4xl font-bold text-white tracking-wide">
                    Stopwatch Timer
                </h2>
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
}

export default StopWatch;