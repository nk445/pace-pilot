'use Client';
import { useState } from 'react';

export default function Schedule({weekNum}: {weekNum: number}) {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <>
            <div className="weekHeader border-gray-200 rounded-lg bg-white shadow-sm">Week {weekNum}</div>
        </>
    )
}