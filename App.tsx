import React, { useState, useRef, useEffect } from 'react';
import { CalendarGrid } from './components/CalendarGrid';

export type Theme = 'minimal' | 'midnight' | 'nature';

export default function App() {
  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null); // null means "follow system month"
  const [selectedDay, setSelectedDay] = useState<number>(new Date().getDate());
  const [theme, setTheme] = useState<Theme>('minimal');
  
  const [isYearPickerOpen, setIsYearPickerOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  // System date reference
  const systemDate = new Date();
  const systemYear = systemDate.getFullYear();
  const systemMonth = systemDate.getMonth();
  const systemDay = systemDate.getDate();

  // Determine effective current view
  const activeMonth = selectedMonth !== null ? selectedMonth : systemMonth;
  
  // Check if we are viewing "Today's" context
  const isTodayView = selectedYear === systemYear && activeMonth === systemMonth && selectedDay === systemDay;

  // Close picker when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
        setIsYearPickerOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handlePrevYear = () => setSelectedYear(prev => prev - 1);
  const handleNextYear = () => setSelectedYear(prev => prev + 1);
  const togglePicker = () => setIsYearPickerOpen(!isYearPickerOpen);
  const selectYear = (year: number) => {
    setSelectedYear(year);
    setIsYearPickerOpen(false);
  };

  const handleResetToday = () => {
    setSelectedYear(systemYear);
    setSelectedMonth(null); // Reset to track system month
    setSelectedDay(systemDay); // Reset to today
  };

  const handleMonthSelect = (monthIndex: number) => {
    setSelectedMonth(monthIndex);
  };

  const handleDaySelect = (day: number) => {
    setSelectedDay(day);
  };

  // Generate a range of years for the dropdown
  const yearsList = Array.from({ length: 101 }, (_, i) => selectedYear - 50 + i);

  // Scroll the picker to the selected year when opened
  useEffect(() => {
    if (isYearPickerOpen && pickerRef.current) {
      const selectedEl = pickerRef.current.querySelector('[data-selected="true"]');
      if (selectedEl) {
        selectedEl.scrollIntoView({ block: 'center' });
      }
    }
  }, [isYearPickerOpen]);

  // Theme styles configuration
  const getAppBackground = () => {
    switch(theme) {
      case 'midnight': return 'bg-slate-900 text-slate-100';
      // Switched to a bright sunlit forest for contrast with dark mode
      case 'nature': return 'bg-[url("https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2560&auto=format&fit=crop")] bg-cover bg-center bg-fixed text-emerald-950';
      case 'minimal': 
      default: return 'bg-white text-black';
    }
  };

  const getButtonStyles = (isActive: boolean) => {
    if (theme === 'midnight') {
      return isActive ? 'bg-indigo-600 text-white border-indigo-500' : 'bg-slate-800 border-slate-600 hover:bg-slate-700 text-slate-200';
    }
    if (theme === 'nature') {
      // Light glass styles for nature
      return isActive 
        ? 'bg-emerald-700 text-white border-emerald-800 font-bold shadow-lg' 
        : 'bg-white/60 border-emerald-900/20 text-emerald-900 hover:bg-white/90 backdrop-blur-sm';
    }
    // Minimal
    return isActive ? 'bg-black text-white border-black' : 'bg-white border-gray-300 hover:bg-gray-100 text-black';
  };

  // Helper for Today button styling to handle 3 themes
  const getTodayButtonStyles = () => {
    const base = "border-2 px-6 py-2 ml-4 h-[60px] flex items-center justify-center transition-all select-none rounded-lg shadow-sm";
    
    if (isTodayView) {
      if (theme === 'minimal') return `${base} bg-green-500 text-white border-green-600 font-bold`;
      if (theme === 'midnight') return `${base} bg-emerald-600 border-emerald-400 text-white font-bold shadow-[0_0_15px_rgba(16,185,129,0.5)]`;
      if (theme === 'nature') return `${base} bg-amber-500 border-amber-600 text-white font-bold shadow-lg`;
    } else {
      // Inactive "Today" styles
      if (theme === 'minimal') return `${base} bg-transparent opacity-80 border-red-500 text-red-500 line-through`;
      if (theme === 'midnight') return `${base} bg-transparent opacity-80 border-rose-400 text-rose-300 line-through`;
      if (theme === 'nature') return `${base} bg-white/40 opacity-90 border-rose-600 text-rose-800 line-through font-medium backdrop-blur-sm`;
    }
    return base;
  };

  return (
    <div className={`min-h-screen w-full flex flex-col items-center pt-8 font-sans transition-colors duration-500 ${getAppBackground()}`}>
      
      {/* Theme Switcher */}
      <div className="flex gap-2 mb-8 bg-black/10 p-1 rounded-full backdrop-blur-sm">
        {(['minimal', 'midnight', 'nature'] as Theme[]).map((t) => (
          <button
            key={t}
            onClick={() => setTheme(t)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
              theme === t 
                ? 'bg-white text-black shadow-md scale-105' 
                : 'text-current opacity-70 hover:opacity-100'
            }`}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Header Control Row */}
      <div className="flex items-center gap-6 mb-6 relative z-50">
        
        {/* Left Controls: < Prev */}
        <div className="flex items-center gap-2">
          <button 
            onClick={handlePrevYear}
            className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors text-2xl font-bold pb-1 leading-none select-none border ${getButtonStyles(false)}`}
            aria-label="Previous Year"
          >
            &lt;
          </button>
        </div>

        {/* Year Box */}
        <div className="relative" ref={pickerRef}>
          <div 
            onClick={togglePicker}
            className={`w-[140px] border-2 py-2 text-center cursor-pointer select-none rounded-lg shadow-sm transition-all ${getButtonStyles(false)}`}
          >
            <span className="text-4xl font-bold tracking-widest">{selectedYear}</span>
          </div>

          {/* Year Picker Popup */}
          {isYearPickerOpen && (
            <div className={`absolute top-full left-0 w-full mt-2 border-2 max-h-60 overflow-y-auto shadow-xl text-center rounded-lg z-[60] ${theme === 'minimal' ? 'bg-white border-black' : theme === 'midnight' ? 'bg-slate-800 border-slate-600 text-white' : 'bg-white/90 border-emerald-900/20 text-emerald-900 backdrop-blur-xl'}`}>
              {yearsList.map(y => (
                <div 
                  key={y}
                  onClick={() => selectYear(y)}
                  data-selected={y === selectedYear}
                  className={`py-2 cursor-pointer ${
                    y === selectedYear 
                      ? (theme === 'nature' ? 'bg-emerald-600 text-white font-bold' : 'bg-orange-500 text-white font-bold')
                      : (theme === 'nature' ? 'hover:bg-emerald-100' : 'hover:bg-white/10')
                  }`}
                >
                  {y}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Controls: Next > */}
        <div className="flex items-center gap-2">
          <button 
            onClick={handleNextYear}
            className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors text-2xl font-bold pb-1 leading-none select-none border ${getButtonStyles(false)}`}
            aria-label="Next Year"
          >
            &gt;
          </button>
        </div>

        {/* Today Box */}
        <button
          onClick={handleResetToday}
          className={getTodayButtonStyles()}
        >
          Today
        </button>

      </div>

      {/* 
        Container width set to standard Letter size width.
      */}
      <div className={`w-[816px] transition-all duration-500 p-8 rounded-xl ${
        theme === 'minimal' ? '' : 
        theme === 'midnight' ? 'bg-slate-800 shadow-2xl shadow-black/50' : 
        'bg-white/70 backdrop-blur-md shadow-2xl border border-white/40' // Nature now uses light glass
      }`}>
        <CalendarGrid 
          year={selectedYear} 
          selectedMonth={selectedMonth}
          selectedDay={selectedDay}
          onMonthSelect={handleMonthSelect}
          onDaySelect={handleDaySelect}
          theme={theme}
        />
      </div>
    </div>
  );
}