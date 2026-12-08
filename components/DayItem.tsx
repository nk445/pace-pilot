import styles from './DayItem.module.css';
import { Day } from '@/types/schedule';

type Props = {
    day: Day
}

export default function DayItem({ day } : Props) {
    return (
        <span className={styles.dayItem}>
            <p className={styles.dayName}><b>{day.dayOfWeek}:</b></p>
            <span>{day.totalDistance} miles</span>
            <p>+ / -</p>
        </span>
    )
}