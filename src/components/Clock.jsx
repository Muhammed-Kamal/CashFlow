import { useState, useEffect } from 'react';

const Clock = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const hours = time.getHours();
    const minutes = time.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = (hours % 12 || 12).toString().padStart(2, '0');
    const displayMinutes = minutes < 10 ? `0${minutes}` : minutes;

    const dateString = new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(time);

    return (
        <div className="flex flex-col items-center justify-center p-8 rounded-[2rem] border-[6px] border-white/90 shadow-2xl select-none w-[280px] sm:w-[350px] bg-[#050810]">
            <div className="flex flex-col items-center w-full" dir="ltr">

                {/* Time */}
                <div
                    className="text-6xl sm:text-7xl font-black tracking-tight leading-none text-white"
                    style={{ fontFamily: "'Tektur', sans-serif" }}
                >
                    {displayHours}:{displayMinutes}
                </div>

                {/* AM/PM */}
                <div
                    className="text-xl sm:text-2xl font-black text-white tracking-[0.3em] mt-3 uppercase leading-none"
                    style={{ fontFamily: "'Tektur', sans-serif" }}
                >
                    {ampm}
                </div>

                {/* Separator */}
                <div className="w-2/3 h-px bg-white/20 my-6"></div>

                {/* Date */}
                <div
                    className="text-white font-black text-sm sm:text-base tracking-wide text-center"
                    style={{ fontFamily: "'Tektur', sans-serif" }}
                >
                    {dateString}
                </div>
            </div>
        </div>
    );
};

export default Clock;
