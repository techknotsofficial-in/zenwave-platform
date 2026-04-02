import React, { useRef, useEffect, useState } from 'react';
import './MarqueeSlider.css';

const MarqueeSlider = ({ children, speed = 1, itemWidth = '300px' }) => {
    const scrollRef = useRef(null);
    const [isHovered, setIsHovered] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);

    useEffect(() => {
        let animationFrameId;
        const container = scrollRef.current;
        if (!container) return;

        // Slowed down scrolling slightly for a more gentle ping-pong effect
        const scrollStep = 0.5;
        let direction = 1;

        const autoScroll = () => {
            if (!container) return;

            // Do not auto-scroll if all items fit comfortably on screen
            if (container.scrollWidth <= container.clientWidth) {
                return;
            }

            if (!isHovered && !isDragging) {
                container.scrollLeft += direction * scrollStep;

                // Check bounds and reverse direction for ping-pong effect
                if (container.scrollLeft >= container.scrollWidth - container.clientWidth - 1) {
                    direction = -1;
                } else if (container.scrollLeft <= 0) {
                    direction = 1;
                }
            }

            animationFrameId = requestAnimationFrame(autoScroll);
        };

        animationFrameId = requestAnimationFrame(autoScroll);
        return () => cancelAnimationFrame(animationFrameId);
    }, [isHovered, isDragging]);

    // Drag handlers
    const onMouseDown = (e) => {
        setIsDragging(true);
        setStartX(e.pageX - scrollRef.current.offsetLeft);
        setScrollLeft(scrollRef.current.scrollLeft);
    };

    const onMouseLeave = () => {
        setIsDragging(false);
        setIsHovered(false);
    };

    const onMouseUp = () => {
        setIsDragging(false);
    };

    const onMouseMove = (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.pageX - scrollRef.current.offsetLeft;
        const walk = (x - startX) * 2; // scroll speed multiplier
        scrollRef.current.scrollLeft = scrollLeft - walk;
    };

    return (
        <div
            className="marquee-wrapper"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={onMouseLeave}
            onMouseDown={onMouseDown}
            onMouseUp={onMouseUp}
            onMouseMove={onMouseMove}
            style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
        >
            <div
                ref={scrollRef}
                className="marquee-scroll-container"
                style={{ '--item-width': itemWidth }}
            >
                <div className="marquee-content">{children}</div>
            </div>
        </div>
    );
};

export default MarqueeSlider;
