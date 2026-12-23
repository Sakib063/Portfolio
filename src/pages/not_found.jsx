import {Link} from "react-router-dom";

const NotFound = () => (
    <section className='shell py-24'>
        <title>Page not found | Saadman Sakib</title>
        <h1 className='wide text-4xl font-extrabold tracking-tight md:text-6xl'>This page doesn’t exist</h1>
        <p className='mt-6 text-lg'><Link to='/' className='text-link'>Go to the home page</Link></p>
    </section>
)

export default NotFound
