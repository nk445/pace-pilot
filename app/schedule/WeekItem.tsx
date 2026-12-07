'use Client';
import DayItem from './DayItem';
import { useState } from 'react';
import type { Week, Day } from '@/types/schedule';

type Props = {
  week: Week;
};

export default function WeekItem({ week }: Props) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div
                className="border-gray-200 rounded-lg bg-white shadow-sm"
                onClick={() => setIsOpen(!isOpen)}
            >
                Week {week.weekNumber}
            </div>

            <ul style={{display: isOpen ? "block" : "none"}}>
                {week.days.map((currDay: Day, index: number) => (
                    <li key={index}>
                        <DayItem day={currDay}/>
                    </li>
                ))}
            </ul>
        </>
    )
}