import { useEffect, useState } from 'react';
import './AgeDisplay.css';

interface AgeDisplayProps {
    years: number | null;
    months: number | null;
    days: number | null;
}

const AnimatedNumber = ({ value }: { value: number | null }) => {
    const [displayValue, setDisplayValue] = useState<string | number>('--');

    useEffect(() => {
        if (value === null) {
            setDisplayValue('--');
            return;
        }

        let start = 0;
        const end = value;
        const duration = 1000;
        const startTime = performance.now();

        const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            const currentNumber = Math.floor(progress * (end - start) + start);
            setDisplayValue(currentNumber);

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [value]);

    return <span className="animated-number">{displayValue}</span>;
};

const AgeDisplay = ({ years, months, days }: AgeDisplayProps) => {
    return (
        <div className="age-display">
            <div className="display-row">
                <AnimatedNumber value={years} />
                <h1>years</h1>
            </div>
            <div className="display-row">
                <AnimatedNumber value={months} />
                <h1>months</h1>
            </div>
            <div className="display-row">
                <AnimatedNumber value={days} />
                <h1>days</h1>
            </div>
        </div>
    );
};

export default AgeDisplay;
