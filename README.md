# Time Flow

Time Flow is a simple React and TypeScript project that combines a live digital clock, a countdown timer, and a stopwatch in one clean interface.

The goal of this project was to practice working with React hooks, TypeScript, and real-time updates using `setInterval`.

## Features

### Live Clock

* Displays current time in real time
* Shows:

  * Hours
  * Minutes
  * Seconds
  * AM / PM
  * Current day and full date

### Countdown Timer

* Set custom hours, minutes, and seconds
* Start, stop, and reset the timer
* Automatically stops when the timer reaches zero
* Prevents invalid negative values

### Stopwatch

* Real-time stopwatch functionality
* Start, stop, and reset controls
* Automatic conversion between seconds, minutes, and hours

## Built With

* React
* TypeScript
* Tailwind CSS
* Vite
* Lucide React


## Project Structure

```bash
src/
│
├── components/
│   ├── TopBar.tsx
│   ├── Timmer.tsx
│   ├── StopWatch.tsx
│   └── index.ts
│
├── utils/
│   └── types.ts
│
├── App.tsx
└── main.tsx

## Getting Started

Clone the repository:

```bash
git clone <your-repository-url>
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

---

## What I Learned

While building this project, I practiced:

* React hooks (`useState`, `useEffect`)
* Real-time updates with `setInterval`
* State management
* TypeScript typing
* Component-based architecture
* Building reusable UI components
* Tailwind CSS styling

---

## Future Improvements

Some features I may add later:

* Pause and resume support for the timer
* Alarm sound when countdown finishes
* Lap feature in stopwatch
* Save timer data using localStorage
* More themes and animations

## Author

Built by Akhtar Raza
