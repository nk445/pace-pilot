'use client';
import WeekItem from '../../components/WeekItem';
import type { Week, Day } from '@/types/schedule';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Schedule() {
    const schedule = JSON.parse(sessionStorage.scheduleData);
    const weeks = schedule.weeks;
    return (    
        <>
            <ul>
                {weeks.map((currWeek: Week) => (
                    <Card key={currWeek.weekNumber}>
                        <WeekItem week={currWeek}/>
                    </Card>
                ))}
            </ul>
        </>
    )
}