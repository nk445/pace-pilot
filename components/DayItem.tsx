import styles from './DayItem.module.css';
import { Day } from '@/types/schedule';
import RunItem from './RunItem';

type Props = {
    day: Day
}

export default function DayItem({ day } : Props) {
    return (
        <span className={styles.dayItem}>
            <p className={styles.dayName}><b>{day.dayOfWeek}:</b></p>
            <RunItem run={day.runList[0]}/>
            <p>+ / -</p>
        </span>
    )
}