'use Client';
import { useState } from 'react';

export default function Schedule({weekNum}: {weekNum: number}) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div
                className="border-gray-200 rounded-lg bg-white shadow-sm"
                onClick={() => setIsOpen(!isOpen)}
            >
                Week {weekNum}
            </div>

            <ul style={{display: isOpen ? "block" : "none"}}>
                <li>Day 1</li>
                <li>Day 2</li>
                <li>Day 3</li>
            </ul>
        </>
    )
}