'use Client';
import DayItem from './DayItem';
import { useState } from 'react';
import type { Week, Day } from '@/types/schedule';
import { ChevronDown } from "lucide-react";

type Props = {
  week: Week;
};

export default function WeekItem({ week }: Props) {
    const [isOpen, setIsOpen] = useState(false);
    const days = week.days;

    return (
        <>
            <div onClick={() => setIsOpen(!isOpen)}>
                <div className="flex items-center justify-between">
                    <span className="font-bold">Week {week.weekNumber}</span>
                    <ChevronDown
                        className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                </div>
            </div>
            {isOpen && (
                <ul>
                    {days.map((currDay: Day, index: number) => (
                        <li key={currDay.dayOfWeek}>
                            <DayItem day={currDay}/>
                        </li>
                    ))}
                </ul>
            )}
        </>
    )
}