'use client';
import { json } from 'stream/consumers';
import WeekItem from './WeekItem';
import type { Week, Day } from '@/types/schedule';

export default function Schedule() {
    const schedule = JSON.parse(sessionStorage.scheduleData);
    const weeks = schedule.weeks;
    return (    
        <>
            <ul>
                {weeks.map((week: Week, index: number) => (
                    <li key={index}>
                        <h3>{week.weeklyMileage}: </h3>
                        [{week.days.map((day: Day) => day.totalDistance).join(", ")}]
                    </li>
                    
                ))}
            </ul>
            <div className="weekList">
                <WeekItem weekNum={1}/>
                <WeekItem weekNum={2}/>
                <WeekItem weekNum={3}/>
            </div>
        </>
    )
}