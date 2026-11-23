import Layout from "../components/layout.jsx";
import Button from "../components/button.jsx";
import {Divider, PageTitle, SectionHeading} from "../components/headings.jsx";

const EXPERIENCE = [
    {
        date: 'January 2026 - Present', title: 'Software Engineer (Backend)',
        lines: ['Cocoon Agency, London (Remote)'],
        points: [
            'RESTful API development with Python based ecosystem like FastAPI and Django.',
            'RAG and AI chatbot development using Gemini API.',
            'Using Celery to create scheduled jobs.',
        ],
    },
    {
        date: 'January 2025 - January 2026', title: 'Software Developer (Full Stack)',
        lines: ['iXora Solution LTD, Dhaka'],
        points: [
            'Full stack web application development with React.js and Node.js.',
            'Collaborating with cross-platform app development.',
            'Writing project analysis and project schedule estimation documents.',
        ],
    },
    {
        date: 'May 2024 - August 2024', title: 'Laravel Intern',
        lines: ['Microdeft, Dhaka'],
        points: [
            'Web application modules development.',
            'RESTful API development.',
            'Using Eloquent ORM to interact with MySQL.',
        ],
    },
    {
        date: '2021 - 2022',
        title: 'IT Support',
        lines: ['Quantabit', 'Australia (Remote)'],
        points: [
            'Data Entry.',
        ],
    },
]

const EDUCATION = [
    {
        date: '2024', title: 'B.Sc in CSE',
        lines: ['United International University', 'Major: Software Engineer', 'CGPA: 3.45'],
    },
    {
        date: '2019', title: 'Higher Secondary (School) Certificate (H.S.C)',
        lines: ['Monipur High School & College', 'GPA: 3.75'],
    },
    {
        date: '2017', title: 'Secondary School Certificate (S.S.C)',
        lines: ['Monipur High School & College', 'GPA: 4.95'],
    },
]

const PERSONAL = [
    {label: 'Address', value: 'Mirpur, Dhaka'},
    {label: 'Languages', value: 'English, Bangla'},
    {label: 'Country', value: 'Bangladesh'},
    {label: 'Open To', value: 'On-Site, Remote, Hybrid'},
    {label: 'Fun Fact', value: 'I make the best cup of tea'},
    {label: 'Hobbies', value: 'Gaming, Traveling, Reading'},
]

const Timeline = ({heading, icon, items}) => (
    <div>
        <h3 className='mb-6 text-xl font-bold sm:text-2xl'>{heading}</h3>
        <ol className='space-y-8 border-l-2 border-surface pl-8'>
            {items.map(item => (
                <li key={item.title} className='relative'>
                    <span
                        className='absolute -left-[3.05rem] top-0 flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm'>
                        <ion-icon name={icon}></ion-icon>
                    </span>
                    <span className='mb-2 inline-block rounded-full bg-surface px-3 py-1 text-xs sm:text-sm'>
                        {item.date}
                    </span>
                    <p className='mb-2 font-bold'>{item.title}</p>
                    {item.lines.map(line => <p key={line} className='mb-1 text-sm sm:text-base'>{line}</p>)}
                    {item.points && (
                        <ul className='mt-3 list-disc space-y-1 pl-5 text-sm text-white/80 marker:text-brand'>
                            {item.points.map(point => <li key={point}>{point}</li>)}
                        </ul>
                    )}
                </li>
            ))}
        </ol>
    </div>
)

const AboutMe = () => {
    return (
        <Layout text='ABOUT' accent='ME'>
            <PageTitle text='ABOUT' accent='ME'/>

            <SectionHeading text='Education &' accent='Experience'/>
            <div className='mx-auto grid max-w-4xl gap-12 md:grid-cols-2 md:gap-10 lg:gap-16'>
                <Timeline heading='Education' icon='book-sharp' items={EDUCATION}/>
                <Timeline heading='Experience' icon='briefcase-sharp' items={EXPERIENCE}/>
            </div>
            <div className='mt-12 flex justify-center md:justify-end'>
                <Button label='My Projects' icon='arrow-forward-sharp' to='/projects'/>
            </div>

            <Divider/>

            <SectionHeading text='Personal' accent='Information'/>
            <dl className='mx-auto grid max-w-4xl gap-x-10 gap-y-5 sm:grid-cols-2'>
                {PERSONAL.map(item => (
                    <div key={item.label} className='rounded-xl bg-surface px-5 py-4'>
                        <dt className='text-sm font-semibold uppercase text-brand'>{item.label}</dt>
                        <dd className='mt-1'>{item.value}</dd>
                    </div>
                ))}
            </dl>
            <div className='mt-12 flex justify-center md:justify-end'>
                <Button label='More of Me' icon='arrow-forward-sharp' to='/my-stories'/>
            </div>
        </Layout>
    )
}

export default AboutMe
