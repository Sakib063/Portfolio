import {useRef, useState} from "react";
import emailjs from '@emailjs/browser';
import {toast, Toaster} from "react-hot-toast";
import Layout from "../components/layout.jsx";
import Button from "../components/button.jsx";
import {PageTitle} from "../components/headings.jsx";

const SOCIALS = [
    {href: 'https://github.com/Sakib063', icon: 'logo-github', label: 'GitHub'},
    {href: 'https://www.linkedin.com/in/saadman-sakib-mihad-507000279/', icon: 'logo-linkedin', label: 'LinkedIn'},
]

const CONTACTS = [
    {icon: 'mail-unread-sharp', label: 'Mail Me', value: 'saadmansakib275@gmail.com', href: 'mailto:saadmansakib275@gmail.com'},
    {icon: 'phone-portrait-sharp', label: 'Call Me', value: '+8801635028005', href: 'tel:+8801635028005'},
]

const FIELD = 'w-full bg-surface px-6 py-3 text-white placeholder-white/50 transition-shadow duration-300 focus:outline-none focus:ring-2 focus:ring-brand'

const Contact = () => {
    const form = useRef()
    const [sending, setSending] = useState(false)

    const send_mail = (e) => {
        e.preventDefault()
        setSending(true)
        emailjs.sendForm('service_fk09fp2', 'template_xuna3if', form.current, {
            publicKey: 'S9nQhuUlez6wAQ0QD'
        }).then(
            () => {
                toast.success('Mail Sent Successfully!')
                form.current.reset();
            },
            (err) => {
                toast.error("An Error Occurred.")
                console.log(err.text)
            }
        ).finally(() => setSending(false))
    }

    return (
        <>
            <Toaster position="top-right" toastOptions={{
                style: {background: '#252525', color: '#fff'},
                success: {iconTheme: {primary: '#068BF7', secondary: '#fff'}},
            }}/>
            <Layout text='GET IN' accent='TOUCH'>
                <PageTitle text='GET IN' accent='TOUCH'/>
                <div className='grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16'>
                    <div>
                        <h2 className='text-2xl font-bold'>Shoot me a DM!</h2>
                        <p className='my-4 leading-relaxed'>
                            Please do not hesitate to contact me. I am always up for talking about fresh endeavors,
                            original concepts, or chances to contribute to your goals.
                        </p>
                        <ul className='my-6 space-y-4'>
                            {CONTACTS.map(item => (
                                <li key={item.label}>
                                    <a href={item.href}
                                       className='flex items-center gap-3 transition-colors duration-300 hover:text-brand'>
                                        <span className='flex text-4xl text-brand'><ion-icon name={item.icon}></ion-icon></span>
                                        <span>
                                            <span className='block'>{item.label}</span>
                                            <span className='block break-all text-sm text-white/80'>{item.value}</span>
                                        </span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <div className='flex justify-center gap-6 lg:justify-start'>
                            {SOCIALS.map(s => (
                                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                                   aria-label={s.label}
                                   className='flex h-12 w-12 items-center justify-center rounded-full bg-surface text-2xl transition-colors duration-300 hover:bg-brand'>
                                    <ion-icon name={s.icon}></ion-icon>
                                </a>
                            ))}
                        </div>
                    </div>
                    <form ref={form} onSubmit={send_mail} className='flex flex-col gap-4'>
                        <div className='grid gap-4 sm:grid-cols-2'>
                            <input type='text' name='name' required autoComplete="off" placeholder='Your Name'
                                   aria-label='Your Name' className={`${FIELD} rounded-full`}/>
                            <input type='email' name='email' required autoComplete="off" placeholder='Your Email'
                                   aria-label='Your Email' className={`${FIELD} rounded-full`}/>
                        </div>
                        <input type='text' name='form_subject' autoComplete="off" placeholder='Your Subject'
                               aria-label='Your Subject' className={`${FIELD} rounded-full`}/>
                        <textarea name='message' required placeholder='Your Message' rows='6'
                                  aria-label='Your Message' className={`${FIELD} rounded-xl py-4`}></textarea>
                        <div className='mt-2 flex justify-center lg:justify-start'>
                            <Button type='submit' label={sending ? 'Sending...' : 'Send Your Message'}
                                    icon='chatbox-sharp' disabled={sending}/>
                        </div>
                    </form>
                </div>
            </Layout>
        </>
    )
}

export default Contact
