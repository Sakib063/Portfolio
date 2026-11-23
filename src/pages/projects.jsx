import Layout from "../components/layout.jsx";
import Button from "../components/button.jsx";
import {Divider, PageTitle} from "../components/headings.jsx";

const PROJECTS = [
    {
        title: 'CEHRSR',
        tech: 'Next.js 14, Multichain, PostgreSQL, spaCy',
        description: 'A permission blockchain based web-application for patients and doctors to view and store patient medical data as well as summarize patient medical history using NLP.',
    },
    {
        title: 'Easy E-waste',
        tech: 'Laravel, Bootstrap, MySQL',
        description: 'A web-application for electrical and electronics device manufacturing companies to manage their electronic waste by recycling, reusing and reducing it.',
    },
    {
        title: 'AutoCare System',
        tech: 'PHP, HTML, CSS, MySQL, JavaScript',
        description: 'A web-application that creates a bridge between car owners and car service providers by allowing car owners to make appointments for car servicing to the service providers. It also has an online marketplace for car accessories.',
    },
    {
        title: 'UIU Content Bank',
        tech: 'Java, JavaFX, MySQL',
        description: 'A software developed using Java to upload, store, share and download study materials such as pdf, images and research papers. The GUI has been developed with JavaFX. A MySQL server acts as the database for this software.',
    },
    {
        title: 'Funding Future',
        tech: 'PHP, HTML, CSS, Bootstrap, MySQL, JavaScript',
        description: 'A web-application to create donation campaign and donate money to selected campaigns using mobile or online banking. This web-application has the feature to create donation campaigns and keep track of the donations. A donation goal can also be set for a campaign.',
    },
    {
        title: 'Covid Registration',
        tech: 'Laravel',
        description: 'A web-application for users to register and choose their desired vaccination centers. This has an automated system that assigns vaccination dates to users and a notification system that sends email notification to users at a designated time before the vaccination date. This system features laravel task scheduler and custom Artisan command.',
        note: 'This project is still under development',
    },
    {
        title: 'Smart Bike Parking',
        tech: 'Arduino, C++',
        description: 'An arduino based embedded system that eases bike parking and strengthens bike’s security against malicious intends and environmental hazards.',
    },
    {
        title: 'Home Automation for Physically Challenged Individuals',
        tech: 'Arduino, ESP32, C++, PHP, JavaScript',
        description: 'An iot based embedded automated system for physically challenged people to navigate with ease at their home with a web-application as an interface for family members to monitor.',
    },
    {
        title: 'Firefighting Robot',
        tech: 'Arduino, ESP32-CAM, YOLOv8, C++, Python',
        description: 'A four wheeled iot based robot that detects fire using computer vision and extinguishes fire via water pump. This robot has been trained with YOLOv8 model to detect fire.',
    },
]

const ProjectCard = ({title, tech, description, note}) => (
    <article className='flex h-full flex-col rounded-xl border border-brand bg-surface p-6 transition-colors duration-300 hover:bg-[#2c2c2c] sm:p-8 sm:last:odd:col-span-2 sm:last:odd:mx-auto sm:last:odd:w-[calc(50%-0.75rem)] lg:last:odd:col-span-1 lg:last:odd:mx-0 lg:last:odd:w-auto'>
        <h2 className='text-center text-2xl font-bold text-brand'>{title}</h2>
        <p className='my-4 text-sm font-semibold text-white/80'>{tech}</p>
        <p className='leading-relaxed'>{description}</p>
        {note && <p className='mt-4 text-sm font-semibold text-brand'>{note}</p>}
    </article>
)

const Projects = () => {
    return (
        <Layout text='MY' accent='PROJECTS'>
            <PageTitle text='MY' accent='PROJECTS'/>
            {/* Rows break out of the page column: 3 equal cards spanning 80% of the screen on lg+.
                +2.5rem offsets main's asymmetric lg padding (pl-8 / pr-28) so the row centres on the screen. */}
            <div className='grid auto-rows-fr grid-cols-1 gap-6 sm:grid-cols-2 lg:relative lg:left-[calc(50%+2.5rem)] lg:w-[80vw] lg:-translate-x-1/2 lg:grid-cols-3'>
                {PROJECTS.map(project => <ProjectCard key={project.title} {...project}/>)}
            </div>
            <div className='mt-12 flex justify-center md:justify-end'>
                <Button label='Check Out My GitHub' icon='logo-github' href='https://github.com/Sakib063'/>
            </div>

            <Divider/>

            <PageTitle text='MY' accent='PUBLICATIONS' section/>
            <article className='rounded-xl bg-surface p-6 sm:p-8'>
                <h2 className='text-center text-xl font-bold sm:text-2xl lg:text-3xl'>
                    IoT-Based Object-Detection System to Safeguard Endangered Animals and Bolster Agricultural Farm
                    Security
                </h2>
                <p className='my-6 leading-relaxed'>
                    Significant threats to ecological equilibrium and sustainable agriculture are posed by the
                    extinction of endangered animal species and the subsequent effects on farms. Farmers face difficult
                    decisions, such as installing electric fences to protect their farms, although these measures can
                    harm animals who are facing the threat of extinction and essential for maintaining ecological
                    equilibrium. To tackle these essential issues, this research introduces an innovative solution in
                    the form of an object-detection system.
                </p>
                <div className='flex justify-center md:justify-end'>
                    <Button label='Read All About It' icon='document-text-sharp'
                            href='https://www.researchgate.net/publication/375816952_IoT-Based_Object-Detection_System_to_Safeguard_Endangered_Animals_and_Bolster_Agricultural_Farm_Security'/>
                </div>
            </article>
        </Layout>
    )
}

export default Projects
