
import React, { useState } from "react";
import "../styles/App.css";

const App = () => {
  const months = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
  ];

  const [month, setMonth] = useState(new Date().getMonth());
  const [year, setYear] = useState(new Date().getFullYear());

  const [isEditing, setIsEditing] = useState(false);
  const [inputYear, setInputYear] = useState(year);

  // Get number of days in selected month
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Get starting weekday of selected month
  const firstDay = new Date(year, month, 1).getDay();

  // Generate calendar dates
  const calendarDays = [];

  // Empty cells before first day
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }

  // Actual dates
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  // Previous month
  const prevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  // Next month
  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  // Previous year
  const prevYear = () => {
    setYear(year - 1);
  };

  // Next year
  const nextYear = () => {
    setYear(year + 1);
  };

  // Enable year editing
  const handleDoubleClick = () => {
    setInputYear(year);
    setIsEditing(true);
  };

  // Save edited year
  const saveYear = () => {
    const parsedYear = Number(inputYear);

    if (
      Number.isInteger(parsedYear) &&
      parsedYear >= 1 &&
      parsedYear <= 9999
    ) {
      setYear(parsedYear);
    }

    setIsEditing(false);
  };

  return (
    <div className="calendar-container">

      <h1>Calendar</h1>

      <div className="calendar-controls">

        {/* Month Dropdown */}
        <select
          id="month"
          value={month}
          onChange={(e) => setMonth(Number(e.target.value))}
        >
          {months.map((item, index) => (
            <option key={index} value={index}>
              {item}
            </option>
          ))}
        </select>

        {/* Editable Year */}
        {isEditing ? (
          <input
            id="year-input"
            type="number"
            value={inputYear}
            onChange={(e) => setInputYear(e.target.value)}
            onBlur={saveYear}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                saveYear();
              }

              if (e.key === "Escape") {
                setIsEditing(false);
              }
            }}
            autoFocus
          />
        ) : (
          <span
            id="year"
            onDoubleClick={handleDoubleClick}
          >
            {year}
          </span>
        )}

      </div>

      {/* Navigation Buttons */}
      <div className="navigation">

        <button id="prev-year" onClick={prevYear}>
          &lt;&lt;
        </button>

        <button id="prev-month" onClick={prevMonth}>
          &lt;
        </button>

        <button id="next-month" onClick={nextMonth}>
          &gt;
        </button>

        <button id="next-year" onClick={nextYear}>
          &gt;&gt;
        </button>

      </div>

      {/* Calendar Table */}
      <table id="calendar">

        <thead>
          <tr>
            <th>Sun</th>
            <th>Mon</th>
            <th>Tue</th>
            <th>Wed</th>
            <th>Thu</th>
            <th>Fri</th>
            <th>Sat</th>
          </tr>
        </thead>

        <tbody>
          {Array.from(
            { length: Math.ceil(calendarDays.length / 7) },
            (_, rowIndex) => (
              <tr key={rowIndex}>
                {calendarDays
                  .slice(rowIndex * 7, rowIndex * 7 + 7)
                  .map((day, colIndex) => (
                    <td key={colIndex}>
                      {day}
                    </td>
                  ))}
              </tr>
            )
          )}
        </tbody>

      </table>

    </div>
  );
};

export default App;
