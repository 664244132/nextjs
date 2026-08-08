"use client";

import { useState } from "react";

const Counter = () => {
    const [count, setCount] = useState(0);

    return (
        <>
            <div className="flex items-center gap-4">
                <button className="cursor-pointer bg-green-400 text-4xl" onClick={() => setCount(count - 1)}>
                    -
                </button>
                <span>{count}</span>
                <button className="cursor-pointer bg-red-400 text-4xl" onClick={() => setCount(count + 1)}>
                    +
                </button>
            </div >
        </>
    );
};

export default Counter