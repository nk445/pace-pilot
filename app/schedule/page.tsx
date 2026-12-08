'use client';
import WeekItem from '../../components/WeekItem';
import type { Week, Schedule } from '@/types/schedule';
import { Card } from "@/components/ui/card";
import { useState, useEffect } from 'react';
import styles from './page.module.css';

export default function Schedule() {
    const [data, setData] = useState("");

    useEffect(() => {
        const saved = sessionStorage.getItem("scheduleData");
        if (saved) {
            setData(saved);
        }
    }, []);

    if (!data) {
        return <p>Loading...</p>;
    }

    const schedule = JSON.parse(data);
    const weeks = schedule.weeks;

    return (
        <>
            <h1 className={styles.title}>
                {schedule.weeks.length} Week Schedule
            </h1>

            <ul className={styles.schedule}>
                {weeks.map((currWeek: Week) => (
                    <Card key={currWeek.weekNumber}>
                        <WeekItem week={currWeek}/>
                    </Card>
                ))}
            </ul>
        </>
    )
}