import { Day } from '@/types/schedule';
type Props = {
    day: Day
}

export default function DayItem({ day } : Props) {
    return (
        <p>{day.dayOfWeek}: total Distance {day.totalDistance}</p>
    )
}