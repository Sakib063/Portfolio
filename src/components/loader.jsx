import {useEffect, useRef, useState} from "react";

const PLAY_MS = 1000
const FADE_MS = 300
const GIVE_UP_MS = 2500

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// The opening animation. It covers the page while photos load underneath, and
// plays once per page load. Its code is a separate file, so if that is slow or
// fails to arrive the page is shown anyway.
const Loader = () => {
    const [phase, setPhase] = useState(() => reducedMotion() ? 'done' : 'playing')
    const stage = useRef(null)
    const player = useRef(null)

    useEffect(() => {
        if (phase === 'done') {
            player.current?.destroy()
            return
        }
        if (phase === 'leaving') {
            const timer = setTimeout(() => setPhase('done'), FADE_MS)
            return () => clearTimeout(timer)
        }

        let cancelled = false
        const leave = () => setPhase('leaving')
        let timer = setTimeout(leave, GIVE_UP_MS)

        Promise.all([
            import('lottie-web/build/player/lottie_light'),
            import('../assets/loader.json'),
        ]).then(([lottie, animation]) => {
            if (cancelled) return
            player.current = lottie.default.loadAnimation({
                container: stage.current,
                animationData: animation.default,
                renderer: 'svg',
            })
            clearTimeout(timer)
            timer = setTimeout(leave, PLAY_MS)
        }).catch(() => {
            if (!cancelled) leave()
        })

        return () => {
            cancelled = true
            clearTimeout(timer)
        }
    }, [phase])

    if (phase === 'done') return null

    return (
        <div aria-hidden='true' style={{transitionDuration: `${FADE_MS}ms`}}
             className={`fixed inset-0 z-30 grid place-items-center bg-paper transition-opacity ${phase === 'leaving' ? 'pointer-events-none opacity-0' : ''}`}>
            <div ref={stage} className='w-[min(80vw,34rem)]'></div>
        </div>
    )
}

export default Loader
