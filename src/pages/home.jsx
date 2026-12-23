import {Link} from "react-router-dom";
import portrait from "../assets/self.jpg";
// Imported rather than served from /public, so the built file name changes with
// the content and browsers never serve a cached old CV.
import resume from "../assets/saadman-resume.pdf";
import Pipeline from "../components/pipeline.jsx";
import {ACHIEVEMENTS, CONTACT, EDUCATION, EXPERIENCE, PAPER, PROJECTS, SKILLS} from "../data/profile.js";
import STORIES from "../data/stories.js";

const External = ({href, children}) => (
    <a href={href} target='_blank' rel='noreferrer' className='text-link'>{children}</a>
)

const Heading = ({children}) => (
    <h2 className='wide mb-10 text-3xl font-extrabold tracking-tight md:mb-14 md:text-5xl'>{children}</h2>
)

const Hero = () => (
    <section className='shell pb-16 pt-4 md:pb-24'>
        <h1 className='wide text-[15vw] md:whitespace-nowrap md:text-[min(9.6vw,8.3rem)] font-extrabold leading-[0.9] tracking-[-0.035em]'>
            Saadman Sakib
        </h1>
        <div className='mt-8 grid gap-10 md:mt-10 md:grid-cols-12 md:gap-8'>
            <div className='flex flex-col justify-end md:col-span-5'>
                <p className='max-w-[24ch] text-2xl font-medium leading-snug lg:text-3xl lg:leading-snug'>
                    Software engineer building backend services, APIs and data pipelines.
                </p>
                <p className='mt-5 max-w-[46ch] text-lg leading-relaxed text-muted'>
                    I have nearly two years of professional experience with Python, Node.js and PHP, and I also build
                    mobile apps in Flutter and web apps in React. I like being hands-on from analysis to
                    deployment, and one day I want to lead an engineering team of my own.
                </p>
                <div className='mt-8 flex flex-wrap items-center gap-x-8 gap-y-4'>
                    <a href={resume} download='saadman-resume.pdf'
                       className='rounded-md bg-cobalt px-6 py-3.5 font-semibold text-white transition-colors hover:bg-cobalt-deep'>
                        Download CV
                    </a>
                    <a href={`mailto:${CONTACT.email}`} className='text-link py-2 font-semibold'>Email me</a>
                </div>
            </div>
            <img src={portrait} width='1365' height='1408' fetchPriority='high'
                 alt='Saadman Sakib, smiling with arms folded, in a concrete university building'
                 className='aspect-[4/5] w-full rounded-2xl object-cover object-[50%_40%] md:col-span-7 md:aspect-auto md:h-[clamp(24rem,62svh,42rem)]'/>
        </div>
    </section>
)

const Experience = () => (
    <section id='experience' className='shell py-16 md:py-24'>
        <Heading>Experience</Heading>
        <ol>
            {EXPERIENCE.map(job => (
                <li key={job.role} className='grid gap-6 border-t border-line py-10 lg:grid-cols-12 lg:gap-8'>
                    <div className='lg:col-span-4'>
                        <h3 className='text-xl font-semibold leading-snug'>{job.role}</h3>
                        <p className='mt-1'>{job.company}</p>
                        <p className='text-muted'>{job.place}</p>
                        <p className='mt-3 text-muted'>{job.dates}</p>
                    </div>
                    <div className='lg:col-span-8'>
                        <Pipeline {...job.pipeline}/>
                        <ul className='max-w-[68ch] list-[square] space-y-2 pl-5 text-lg leading-relaxed marker:text-accent'>
                            {job.points.map(point => <li key={point}>{point}</li>)}
                        </ul>
                    </div>
                </li>
            ))}
        </ol>
    </section>
)

const Skills = () => (
    <section id='skills' className='shell py-16 md:py-24'>
        <Heading>Skills</Heading>
        <dl className='grid gap-x-16 gap-y-8 text-lg md:grid-cols-2'>
            {SKILLS.map(skill => (
                <div key={skill.group}>
                    <dt className='font-semibold'>{skill.group}</dt>
                    <dd className='mt-1 max-w-[52ch] leading-relaxed text-muted'>{skill.items}</dd>
                </div>
            ))}
        </dl>
    </section>
)

const Projects = () => (
    <section id='projects' className='shell py-16 md:py-24'>
        <Heading>Projects</Heading>
        <ul className='grid gap-x-16 gap-y-14 md:grid-cols-2'>
            {PROJECTS.map(project => (
                <li key={project.name}>
                    <h3 className='wide text-2xl font-bold tracking-tight'>{project.name}</h3>
                    <p className='mt-3 max-w-[52ch] text-lg leading-relaxed'>{project.description}</p>
                    <p className='mt-3 text-muted'>{project.tech}</p>
                    <p className='mt-4 flex gap-6 font-semibold'>
                        <External href={`${CONTACT.github}/${project.repo}`}>
                            Code<span className='sr-only'> for {project.name}</span>
                        </External>
                        {project.story && (
                            <Link to={`/stories/${project.story}`} viewTransition className='text-link'>
                                Story<span className='sr-only'> behind {project.name}</span>
                            </Link>
                        )}
                    </p>
                </li>
            ))}
        </ul>
        <p className='mt-14 text-lg'>
            <External href={`${CONTACT.github}?tab=repositories`}>More on GitHub</External>
        </p>
    </section>
)

const Research = () => (
    <section id='research' className='shell py-16 md:py-24'>
        <Heading>Research</Heading>
        <div className='grid gap-x-8 gap-y-4 border-t border-line py-6 lg:grid-cols-12'>
            <h3 className='text-xl font-semibold leading-snug lg:col-span-4'>{PAPER.title}</h3>
            <div className='text-lg lg:col-span-6'>
                <p className='max-w-[62ch] leading-relaxed'>{PAPER.summary}</p>
                <p className='mt-3 text-muted'>{PAPER.journal}</p>
                <p className='mt-4 font-semibold'><External href={PAPER.href}>Read the paper</External></p>
            </div>
            <p className='text-lg text-muted lg:col-span-2 lg:text-right'>{PAPER.year}</p>
        </div>
    </section>
)

const Achievements = () => (
    <section id='achievements' className='shell py-16 md:py-24'>
        <Heading>Achievements</Heading>
        <ul>
            {ACHIEVEMENTS.map(item => (
                <li key={item.title} className='grid gap-x-8 gap-y-1 border-t border-line py-6 lg:grid-cols-12'>
                    <h3 className='text-xl font-semibold leading-snug lg:col-span-4'>{item.title}</h3>
                    <p className='text-lg lg:col-span-6'>
                        {item.detail}
                        {item.story && (
                            <Link to={`/stories/${item.story}`} viewTransition className='text-link ml-4 font-semibold'>
                                Story<span className='sr-only'> behind {item.title}</span>
                            </Link>
                        )}
                    </p>
                    <p className='text-lg text-muted lg:col-span-2 lg:text-right'>{item.year}</p>
                </li>
            ))}
        </ul>
    </section>
)

const Education = () => (
    <section id='education' className='shell py-16 md:py-24'>
        <Heading>Education</Heading>
        <div className='grid gap-x-8 gap-y-1 border-t border-line py-6 lg:grid-cols-12'>
            <h3 className='text-xl font-semibold leading-snug lg:col-span-4'>{EDUCATION.degree}</h3>
            <div className='text-lg lg:col-span-6'>
                <p>{EDUCATION.school}, {EDUCATION.place}</p>
                <p className='mt-1 text-muted'>{EDUCATION.result}</p>
            </div>
            <p className='text-lg text-muted lg:col-span-2 lg:text-right'>{EDUCATION.dates}</p>
        </div>
    </section>
)

// Wide, narrow / narrow, wide.
const SPANS = ['md:col-span-7', 'md:col-span-5', 'md:col-span-5', 'md:col-span-7']

const Stories = () => (
    <section id='stories' className='shell py-16 md:py-24'>
        <Heading>Stories</Heading>
        <ul className='grid gap-x-8 gap-y-14 md:grid-cols-12'>
            {STORIES.map((story, i) => (
                <li key={story.slug} className={SPANS[i % SPANS.length]}>
                    <Link to={`/stories/${story.slug}`} viewTransition className='group block'>
                        <img src={story.image.src} alt={story.image.alt} loading='lazy'
                             width={story.image.width} height={story.image.height}
                             style={{objectPosition: story.image.focus, viewTransitionName: `story-${story.slug}`}}
                             className='aspect-[4/3] w-full rounded-2xl object-cover md:aspect-auto md:h-[clamp(18rem,30vw,27rem)]'/>
                        <h3 className='wide mt-5 text-2xl font-bold tracking-tight transition-colors group-hover:text-accent'>
                            {story.title}
                        </h3>
                        <p className='mt-1 text-muted'>{story.result}, {story.year}</p>
                    </Link>
                </li>
            ))}
        </ul>
    </section>
)

const Contact = () => (
    <section id='contact' className='shell pb-20 pt-16 md:pb-28 md:pt-24'>
        <h2 className='wide text-3xl font-extrabold tracking-tight md:text-5xl'>Let’s talk</h2>
        <p className='mt-5 max-w-[52ch] text-lg leading-relaxed text-muted'>
            I’m always up for new ideas and chances to contribute to your goals, whether on-site, hybrid or remote.
        </p>
        <a href={`mailto:${CONTACT.email}`}
           className='mt-10 inline-block text-[clamp(1.25rem,4.4vw,3.25rem)] font-semibold tracking-tight text-link'>
            {CONTACT.email}
        </a>
        <ul className='mt-10 flex flex-wrap gap-x-8 gap-y-4 text-lg'>
            <li><a href={`tel:${CONTACT.phone.replace(/[\s-]/g, '')}`} className='text-link'>{CONTACT.phone}</a></li>
            <li><External href={CONTACT.linkedin}>LinkedIn</External></li>
            <li><External href={CONTACT.github}>GitHub</External></li>
            <li><a href={resume} download='saadman-resume.pdf' className='text-link'>Download CV</a></li>
        </ul>
    </section>
)

const Home = () => (
    <>
        <title>Saadman Sakib | Software Engineer</title>
        <Hero/>
        <Experience/>
        <Skills/>
        <Projects/>
        <Research/>
        <Achievements/>
        <Education/>
        <Stories/>
        <Contact/>
    </>
)

export default Home
