'use client';
import Week from './Week';

export default function Schedule() {
    const handleOpen = () => {

    };
    return (    
        <div className="weekList">
            <Week weekNum={1}/>
            <Week weekNum={2}/>
            <Week weekNum={3}/>
        </div>
    )
}