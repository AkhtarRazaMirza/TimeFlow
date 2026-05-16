import { Clock3 } from "lucide-react";
import type {DateTime} from "../utils/types"

type TopBarProps = {
  dateTime: DateTime
}
function TopBar({dateTime} : TopBarProps) {
  return (
    <div className="w-full bg-gray-900 shadow-2xl">
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col lg:flex-row items-center justify-between gap-4">

        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-orange-500/10 border border-orange-400/20 backdrop-blur-md">
            <Clock3 className="text-orange-400 w-7 h-7" />
          </div>

          <div>
            <h1 className="text-3xl font-extrabold tracking-wide bg-linear-to-r from-orange-400 to-amber-200 bg-clip-text text-transparent">
              Time Aria
            </h1>
          </div>
        </div>

        {/* Time Display */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 px-8 py-4 rounded-3xl shadow-lg">
          <p className="text-amber-50 text-2xl md:text-3xl font-semibold tracking-[0.2em] text-center">
            {dateTime.hour} : {dateTime.minute} : {dateTime.second}
            <span className="text-orange-400 ml-2 text-xl">{dateTime.ampm}</span>
          </p>

          <div className="flex justify-center mt-2">
            <p className="text-gray-400 text-sm md:text-base tracking-wide">
              {dateTime.day} • {dateTime.date} {dateTime.month} {dateTime.year}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopBar;