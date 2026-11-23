// Shared heading styles. Convention everywhere: plain words in white, the
// accented word(s) in brand blue, accent always LAST.

export const TwoTone = ({text, accent}) => (
    <>
        {text && <>{text} </>}
        <span className='text-brand'>{accent}</span>
    </>
)

// Page titles are hidden below md because the mobile header already shows them.
// Pass `section` to use the same look for an always-visible in-page heading.
export const PageTitle = ({text, accent, section = false}) => {
    const Tag = section ? 'h2' : 'h1'
    return (
        <Tag className={`mb-10 text-center text-4xl font-black uppercase leading-tight sm:text-5xl lg:mb-14 lg:text-6xl ${section ? '' : 'hidden md:block'}`}>
            <TwoTone text={text} accent={accent}/>
        </Tag>
    )
}

export const SectionHeading = ({text, accent, className = ''}) => (
    <h2 className={`mb-8 text-center text-2xl font-bold uppercase sm:text-3xl ${className}`}>
        <TwoTone text={text} accent={accent}/>
    </h2>
)

export const Divider = () => (
    <hr className='mx-auto my-16 w-1/2 border-t-2 border-surface md:w-1/4'/>
)
