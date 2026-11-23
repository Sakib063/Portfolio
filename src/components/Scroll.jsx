import {useEffect, useState} from "react";

const Scroll = () => {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const update = () => {
            const el = document.documentElement
            const max = el.scrollHeight - el.clientHeight
            setScrollProgress(max > 0 ? (el.scrollTop / max) * 100 : 0)
        }
        update()
        window.addEventListener('scroll', update, {passive: true});
        window.addEventListener('resize', update);
        return () => {
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, []);

    return (
        <div className="fixed left-0 top-0 z-[60] h-1 bg-brand" style={{width: `${scrollProgress}%`}}></div>
    );
};

export default Scroll;
