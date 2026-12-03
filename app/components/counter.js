'use client';
import { useState } from 'react';

export default function Counter({ step, color }) {
    const [count, setCount] = useState(0);

    function handleClick() {
        const next = count + step;
        setCount(next > 10 ? 0 : next);
    }

    // @ts-ignore
    return (
        <div className="m-4">
            <p className="text-2xl">Count: {count}</p>
            <button
                onClick={handleClick}
                style={{ backgroundColor: color }}
                className="px-4 py-2 text-white rounded"
            >
                +{step}
            </button>
        </div>
    );
}