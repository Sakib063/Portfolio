import {Link, useParams} from "react-router-dom";
import STORIES from "../data/stories.js";
import NotFound from "./not_found.jsx";

const Story = () => {
    const {slug} = useParams()
    const index = STORIES.findIndex(story => story.slug === slug)
    if (index === -1) return <NotFound/>

    const {title, result, year, image, paragraphs} = STORIES[index]
    const next = STORIES[(index + 1) % STORIES.length]

    return (
        <article className='shell pb-24 pt-6 md:pt-10'>
            <title>{`${title} | Saadman Sakib`}</title>
            <h1 className='wide text-4xl font-extrabold leading-none tracking-tight [overflow-wrap:anywhere] md:text-7xl'>{title}</h1>
            <p className='mt-4 text-lg text-muted'>{result}, {year}</p>
            <img src={image.src} alt={image.alt} width={image.width} height={image.height}
                 style={{objectPosition: image.focus, viewTransitionName: `story-${slug}`}}
                 className='mt-10 max-h-[78svh] w-full rounded-2xl object-cover'/>
            <div className='mx-auto mt-12 max-w-[64ch] space-y-6 text-lg leading-relaxed md:text-xl md:leading-relaxed'>
                {paragraphs.map(paragraph => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
            </div>
            <nav aria-label='Stories' className='mx-auto mt-16 flex max-w-[64ch] flex-wrap justify-between gap-x-8 gap-y-4 border-t border-line pt-8 text-lg font-semibold md:text-xl'>
                <Link to='/#stories' viewTransition className='text-link'>All stories</Link>
                <Link to={`/stories/${next.slug}`} viewTransition className='text-link'>Next: {next.title}</Link>
            </nav>
        </article>
    )
}

export default Story
