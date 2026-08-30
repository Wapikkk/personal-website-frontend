import { useEffect, useRef } from 'react';

export function useSnapScroll(itemIndexToCenter: number = 2, scrollAmount: number = 24) {
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = scrollRef.current;
        if (container && container.children.length > itemIndexToCenter) {
            const targetItem = container.children[itemIndexToCenter] as HTMLElement;
            
            const scrollPos = targetItem.offsetTop - container.offsetTop - (container.clientHeight / 2) + (targetItem.clientHeight / 2);
            
            setTimeout(() => {
                container.scrollTo({ top: scrollPos, behavior: 'smooth' });
            }, 150);
        }
    }, [itemIndexToCenter]);

    const handleScroll = (direction: 'up' | 'down') => {
        if (scrollRef.current) {
        scrollRef.current.scrollBy({
            top: direction === 'up' ? -scrollAmount : scrollAmount,
            behavior: 'smooth'
        });
        }
    };

    return { scrollRef, handleScroll };
};