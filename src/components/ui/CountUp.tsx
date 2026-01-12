import React, { useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';

interface CountUpProps {
    end: number;
    duration?: number;
    suffix?: string;
    prefix?: string;
    className?: string;
    useGrouping?: boolean;
}

const CountUp: React.FC<CountUpProps> = ({
    end,
    duration = 2000,
    suffix = '',
    prefix = '',
    className = '',
    useGrouping = true
}) => {
    const [count, setCount] = useState(0);
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    useEffect(() => {
        if (inView) {
            let startTime: number | null = null;
            const step = (timestamp: number) => {
                if (!startTime) startTime = timestamp;
                const progress = Math.min((timestamp - startTime) / duration, 1);

                // Easing function for smooth animation
                const easeOutQuart = 1 - Math.pow(1 - progress, 4);

                setCount(Math.floor(easeOutQuart * end));

                if (progress < 1) {
                    window.requestAnimationFrame(step);
                } else {
                    // Ensure we land exactly on the end number
                    setCount(end);
                }
            };
            window.requestAnimationFrame(step);
        }
    }, [inView, end, duration]);

    return (
        <span ref={ref} className={className}>
            {prefix}{count.toLocaleString(undefined, { useGrouping })}{suffix}
        </span>
    );
};

export default CountUp;
