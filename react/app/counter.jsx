'use client';
import { useState } from 'react';
export default function Counter({ up, down, start, label }) {
    const [value, setValue] = useState(start);
    return (<>
        <p>{label}: {value}</p>
        <button onClick={() => setValue(value + up)}>{`Add ${up}`}</button>
        <button onClick={() => setValue(value + down)}>{`Remove ${down}`}</button>
        <button onClick={() => setValue(start)}>{`Reset (${start})`}</button>
    </>);
};
