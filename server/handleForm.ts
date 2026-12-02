import { generateSchedule } from "./generator";
import type { UserInput, Schedule } from "@/types/schedule";

export function handleForm (data: {
    base: number,
    target: number,
    weeks: number,
    sessions: number
}): Schedule
{
    const input: UserInput = {
        baseMileage: Number(data.base),
        targetMileage: Number(data.target),
        weeks: Number(data.weeks),
        raceUnit: 'mi',
        sessions: Number(data.sessions)
    };

    const schedule: Schedule = generateSchedule(input);
    
    return schedule;
}