'use client';
import WeekItem from './WeekItem';
import type { Week, Day } from '@/types/schedule';

export default function Schedule() {
    const schedule = JSON.parse(sessionStorage.scheduleData);
    const weeks = schedule.weeks;
    return (    
        <>
            <ul>
                {weeks.map((currWeek: Week, index: number) => (
                    <li key={index}>
                        <WeekItem week={currWeek}/>
                    </li>
                ))}
            </ul>
        </>
    )
}