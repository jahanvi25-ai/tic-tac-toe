import { useRef,useState } from 'react'
import emailjs from '@emailjs/browser'
const Contact = () => {
    const formRef = useRef();
    const [loading, setLoading] = useState(false)
    const [form, setForm] = useState({
        name: '',
        email: '',
        message: ''
    })
    const handleChange = ({target:{name,value}})=>{
        setForm({...form,[name]:value})
    }
    const handleSubmit = async(e)=>{
        e.preventDefault()
       setLoading(true)
     try {
         await emailjs.send('service_ozvm6yu','template_sweytwf',{
        from_name:form.name,
        to_name:'Jahanvi',
        from_email: form.email,
        to_email:'chauhanjahanvi69@gmail.com',
        message: form.message
       },'OKj4a3t74YQw5vi0f')
       setLoading(false)
       alert('Your message has been sent!')
       setForm({
        name: '',
        email: '',
        message: ''
       })
     }
      catch (error) {
        setLoading(false)
        console.log(error)
        alert('something went wrong')
     }
    }
    //service_ozvm6yu
  return (
    <section className='c-space my-20' id='contact'>
        <div className='flex-col flex min-h-screen items-center justify-center relative'>
         <div className=''>
               <img src="/assets/terminal.png" alt="terminal" className='absolute left-0 right-0 w-full h-screen'/>
         </div>
        <div className='contact-container '>
               <h1 className='head-text'>Let's Talk</h1>
               <p className='mt-3 text-white/60 text-lg '>
               whether you're looking to build a new website, improve your existing platform or bring a unique project to life, I'm here to help.
               </p>
               <form ref={formRef} onSubmit={handleSubmit} className='space-y-7 mt-12 flex, flex-col'>
                <label className='space-y-3'>
                    <span className='field-label'>Full Name</span>
                    <input
                    type='text'
                    name='name'
                    value={form.name}
                    onChange={handleChange}
                    required
                    className='field-input'
                    placeholder='john doe'
                    />
                </label>

                 <label className='space-y-3'>
                    <span className='field-label'>Email</span>
                    <input
                    type='email'
                    name='email'
                    value={form.email}
                    onChange={handleChange}
                    required
                    className='field-input'
                    placeholder='johndoe@gmail.com'
                    />
                </label>

                 <label className='space-y-3'>
                    <span className='field-label'>Your message</span>
                    <textarea
                    type='message'
                    name='message'
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className='field-input'
                    placeholder="Hi, I wanna give you a job..."
                    />
                </label>
                <button type='submit' className='field-btn' disabled={loading}>
                    {loading? 'sending...':'send message'}
                    <img src="/assets/arrow-up.png" alt="arrow-up" className='field-btn_arrow' />
                </button>
               </form>
        </div>
        </div>
        
    </section>
  )
}

export default Contact