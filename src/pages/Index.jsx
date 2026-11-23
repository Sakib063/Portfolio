import image from '../assets/self.jpg'
// Imported (not served from /public) so the built file name changes with the content,
// which stops browsers from serving a cached old copy after the CV is replaced.
import resume from '../assets/saadman-resume.pdf'
import CountUp from "react-countup";
import Layout from "../components/layout.jsx";
import Button from "../components/button.jsx";
import {TwoTone} from "../components/headings.jsx";

const STATS = [
    {end: 2, suffix: '+', label: 'Years Of Experience'},
    {end: 11, label: 'Projects Completed'},
    {end: 1, label: 'Research Publication'},
]

const Index = () => {
    return (
        <Layout text='' accent='PORTFOLIO'>
            <div
                className='fixed left-0 top-0 -z-10 hidden h-screen w-full bg-brand [clip-path:polygon(0%_0%,15%_0%,25%_100%,0%_100%)] lg:block'></div>
            <section className='flex flex-col items-center gap-10 lg:min-h-[calc(100vh-6rem)] lg:flex-row lg:gap-16'>
                <img src={image} alt='Saadman Sakib'
                     className='h-56 w-56 shrink-0 rounded-full border-2 border-brand object-cover object-top sm:h-64 sm:w-64 lg:h-[480px] lg:w-[360px] lg:rounded-xl lg:border-none xl:h-[560px] xl:w-[420px]'/>
                <div className='flex max-w-xl flex-col items-center text-center lg:items-start lg:text-left'>
                    <h1 className='text-4xl font-black uppercase sm:text-5xl'>
                        <TwoTone text="I'M" accent='SAADMAN'/>
                    </h1>
                    <p className='my-2 text-2xl font-bold uppercase sm:text-3xl lg:text-4xl'>Software Engineer</p>
                    <p className='mt-2 leading-relaxed'>
                        Greetings, I am a programming enthusiast and a skilled software engineer. I am well versed in
                        various programming languages, software architecture and frameworks. I consider myself a team
                        player as well as a quick and adaptive learner. My passion is to work in intricate eco-systems
                        where I can work hands-on in the SDLC process such as the analysis, development and deployment
                        steps. I wish to apply my knowledge and skills in the software development field and become a
                        successful individual. I dream about leading my own software engineering team.
                    </p>
                    <div className='my-10 grid w-full grid-cols-1 gap-6 sm:grid-cols-3'>
                        {STATS.map(stat => (
                            <div key={stat.label}
                                 className='flex items-center justify-center gap-3 lg:justify-start'>
                                <CountUp className='text-4xl font-black text-brand xl:text-5xl' end={stat.end}
                                         suffix={stat.suffix} duration={3}/>
                                <p className='max-w-24 text-left leading-snug'>{stat.label}</p>
                            </div>
                        ))}
                    </div>
                    <div className='flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start'>
                        <Button label='View My Projects' icon='desktop-sharp' to='/projects'/>
                        <Button label='Download My CV' icon='cloud-download-sharp' href={resume}
                                download='saadman-resume.pdf'/>
                        <Button label='More About Me' icon='arrow-forward-sharp' to='/about-me'/>
                    </div>
                </div>
            </section>
        </Layout>
    )
}

export default Index
