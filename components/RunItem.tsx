import { Run } from '@/types/schedule';
import styles from './RunItem.module.css';

type Props = {
    run: Run
}

export default function RunItem({ run } : Props) {
    return (
        <div className={styles.runChip}>{run.distance} miles</div>
    )
}