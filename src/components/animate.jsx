import {useEffect, useState} from "react";
import animate from "../styles/animation.module.css";
import Lottie from "lottie-react";
import animation from "../assets/Animation - 1730385140839.json";

// The intro loader plays once per visit, not on every page change.
let hasPlayed = false

const Animate = ({children}) => {
    const [isLoading, setIsLoading] = useState(!hasPlayed)

    useEffect(() => {
        if (!isLoading) return
        const timer = setTimeout(() => {
            hasPlayed = true
            setIsLoading(false)
        }, 1000)
        return () => clearTimeout(timer)
    }, [isLoading])

    if (isLoading) {
        return (
            <div className={animate.loader_container}>
                <Lottie animationData={animation} loop={true} className={animate.loader_animation}/>
            </div>
        )
    }
    return <>{children}</>
}

export default Animate
