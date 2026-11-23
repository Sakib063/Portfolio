import Layout from "../components/layout.jsx";
import Button from "../components/button.jsx";
import {Divider, PageTitle} from "../components/headings.jsx";

const GH = 'https://github.com/Sakib063/'

// Ordered strongest-first: research/AI and full stack work, then embedded, then smaller web apps.
const PROJECTS = [
    {
        title: 'CEHRSR',
        tech: 'Next.js 14, Multichain, PostgreSQL, spaCy',
        description: 'A permissioned-blockchain web application where doctors and patients view and store medical records, with NLP that summarizes a patient’s medical history.',
        repo: GH + 'CEHRSR',
    },
    {
        title: 'Firefighting Robot',
        tech: 'Arduino, ESP32-CAM, YOLOv8, C++, Python',
        description: 'A four-wheeled IoT robot that detects fire with computer vision and puts it out with a water pump. Fire detection uses a YOLOv8 model trained for the task.',
        repo: GH + 'Firefighter-Robot',
    },
    {
        title: 'Home Automation for Physically Challenged Individuals',
        tech: 'Arduino, ESP32, C++, PHP, JavaScript',
        description: 'An IoT home automation system that helps physically challenged people get around their home, with a web app for family members to monitor them.',
        repo: GH + 'techkriti',
    },
    {
        title: 'Easy E-waste',
        tech: 'Laravel, Bootstrap, MySQL',
        description: 'A web application for electrical and electronics manufacturers to manage their electronic waste by recycling, reusing and reducing it.',
        repo: GH + 'EasyEWaste',
    },
    {
        title: 'AutoCare System',
        tech: 'PHP, HTML, CSS, MySQL, JavaScript',
        description: 'A web application connecting car owners with service providers: owners book servicing appointments, and an online marketplace sells car accessories.',
        repo: GH + 'AutoCare-System',
    },
    {
        title: 'UIU Content Bank',
        tech: 'Java, JavaFX, MySQL',
        description: 'A Java desktop app for uploading, storing, sharing and downloading study materials such as PDFs, images and research papers, with a JavaFX GUI and a MySQL database.',
        repo: GH + 'UIU-content-bank',
    },
    {
        title: 'Smart Bike Parking',
        tech: 'Arduino, C++',
        description: 'An Arduino-based embedded system that makes bike parking easier and protects bikes from theft and environmental hazards.',
        repo: GH + 'Smart-Parking-System',
    },
    {
        title: 'Covid Registration',
        tech: 'Laravel',
        description: 'A web application where users register and choose a vaccination center. It assigns vaccination dates automatically and emails users before their date, using Laravel’s task scheduler and a custom Artisan command.',
        note: 'This project is still under development',
        repo: GH + 'covid-registration',
    },
    {
        title: 'Funding Future',
        tech: 'PHP, HTML, CSS, Bootstrap, MySQL, JavaScript',
        description: 'A web application for creating donation campaigns with goals, donating through mobile or online banking, and tracking donations.',
    },
]

const ProjectCard = ({title, tech, description, note, repo}) => (
    <article className='flex h-full flex-col rounded-xl border border-brand bg-surface p-6 transition-colors duration-300 hover:bg-[#2c2c2c] sm:p-8 sm:last:odd:col-span-2 sm:last:odd:mx-auto sm:last:odd:w-[calc(50%-0.75rem)] lg:last:odd:col-span-1 lg:last:odd:mx-0 lg:last:odd:w-auto'>
        <h2 className='text-center text-2xl font-bold text-brand'>{title}</h2>
        <p className='my-4 text-sm font-semibold text-white/80'>{tech}</p>
        <p className='leading-relaxed'>{description}</p>
        {note && <p className='mt-4 text-sm font-semibold text-brand'>{note}</p>}
        {repo && (
            <a href={repo} target='_blank' rel='noopener noreferrer'
               className='mt-auto inline-flex items-center gap-2 self-start pt-6 text-sm font-semibold text-brand transition-colors duration-300 hover:text-white'>
                <ion-icon name='logo-github'></ion-icon>
                View Code
            </a>
        )}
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
