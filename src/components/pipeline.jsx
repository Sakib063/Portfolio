// A flow of four steps drawn as one line with a stop per step: vertical on
// small screens, horizontal from lg up. The line ends at the last stop.
const Pipeline = ({caption, steps}) => (
    <figure className='mb-8'>
        <figcaption className='mb-6 text-lg font-semibold'>{caption}</figcaption>
        <div className='relative'>
            <div aria-hidden='true'
                 className='absolute bottom-10 left-[5px] top-2 w-0.5 bg-accent lg:bottom-auto lg:left-0 lg:right-[calc((100%-3.75rem)/4-6px)] lg:top-[5px] lg:h-0.5 lg:w-auto'></div>
            <ol className='relative grid gap-6 lg:grid-cols-4 lg:gap-5'>
                {steps.map(step => (
                    <li key={step.name} className='grid grid-cols-[12px_1fr] gap-x-4 lg:block'>
                        <span aria-hidden='true' className='mt-1.5 size-3 bg-accent lg:mb-4 lg:mt-0 lg:block'></span>
                        <span>
                            <span className='block font-semibold'>{step.name}</span>
                            <span className='block text-muted'>{step.detail}</span>
                        </span>
                    </li>
                ))}
            </ol>
        </div>
    </figure>
)

export default Pipeline
