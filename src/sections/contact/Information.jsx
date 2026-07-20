import React, { useRef, useState } from 'react'
import { informationData } from '../../data/contact/informationData'
import { CheckCircle, CloudUpload, Mail, Pen, Phone, Send, ShieldCheck, User } from 'lucide-react'
const Information = () => {
    const fileInputRef = useRef(null)
    const [file, setFile] = useState(null)
    const handleClick = () => {
        fileInputRef.current?.click()
    }
    const handleChange = (e) => {
        const selectedFile = e.target.files[0];

        if(selectedFile){
            setFile(selectedFile);
        }
    };
  return (
    <section className='container py-16'>
        {/* header */}
      <div className="flex flex-col gap-2 items-center text-center mb-8">
        <p className="text-base md:text-lg text-oceanBlue uppercase font-semibold tracking-widest">
          Informasi kontak
        </p>
        <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-2">
          Kami siap membantu anda
        </h2>
        <p className="text-sm md:text-base text-softGray leading-relaxed">
        Hubungi kami melalui kontak yang tersedia atau kirim pesan langsung, tim kami akan merespon secepat mungkin.
        </p>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        {/* contact */}
        <div className='bg-whiteSmoke/70 border border-softGray/20 p-4 shadow-lg rounded-md'>
            <h3 className='title-information relative  text-base md:text-lg font-bold uppercase mb-4'>Hubungi Kami</h3>
            <div className='flex flex-col gap-1'>
                {informationData.map((item, index) => (
                <div key={index} className='border border-softGray/20 py-2 px-4 rounded-md'>
                    <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-4'>
                        <div className='bg-deepNavy p-2 rounded-full'><item.icon className='w-5 h-5 text-whiteSmoke'/></div>
                        <div>
                            <h4 className='text-sm md:text-base font-semibold'>{item.title}</h4>
                            <p className='text-xs md:text-sm text-softGray'>{item.value[0]}</p>
                            {item.value[1] && (
                                <p className='text-xs md:text-sm text-softGray'>{item.value[1]}</p>
                            )}
                        </div>
                    </div>
                    {item.action && (
                        <button className='hidden lg:block bg-deepNavy py-1 px-2 rounded'>
                        <a href={item.action.link} className='flex items-center gap-2'>
                            <item.action.icon className='w-4 h-4 text-whiteSmoke'/>
                            <p className='text-xs text-whiteSmoke'>{item.action.text}</p>
                        </a>
                        </button>
                    )}
                    </div>
                </div>
                ))}
            </div>
        </div>
        {/* message */}
        <div className='bg-whiteSmoke/70 border border-softGray/20 p-4 shadow-lg rounded-md'>
            <h3 className='title-information relative  text-base md:text-lg font-bold uppercase mb-4'>Kirim Pesan</h3>
            <div className='grid grid-cols-2 gap-4 mb-4'>
              <div className='flex items-center gap-3 border border-softGray/20 rounded p-2'>
                    <User className='w-5 h-5 text-softGray'/>
                    <input type="text" placeholder='Nama Lengkap' className='flex-1 text-xs md:text-sm placeholder:text-softGray' />
              </div>
              <div className='flex items-center gap-3 border border-softGray/20 rounded p-2'>
                    <Mail className='w-5 h-5 text-softGray'/>
                    <input type="email" placeholder='Email' className='flex-1 text-xs md:text-sm placeholder:text-softGray' />
              </div>
              <div className='col-span-2 flex items-center gap-3 border border-softGray/20 rounded p-2'>
                    <Phone className='w-4.5 h-4.5 text-softGray'/>
                    <input type="text" placeholder='No.Telpon/WhatsApp' className='flex-1 text-xs md:text-sm placeholder:text-softGray' />
              </div>
               <div className='col-span-2 border border-softGray/20 rounded p-2'>
                    <input type="text" placeholder='Topik/Kategori' className='text-xs md:text-sm placeholder:text-softGray' />
              </div>
              <div className='col-span-2 flex gap-3 border border-softGray/20 rounded p-2'>
                    <Pen className='w-4.5 h-4.5 text-softGray'/>
                    <textarea type="text" placeholder='Pesan Anda' className='flex-1 h-24 text-xs md:text-sm placeholder:text-softGray outline-none' />
              </div>
              <div onClick={handleClick} className='col-span-2 flex items-center justify-center gap-3 border border-dashed border-softGray/40 rounded p-4 cursor-pointer'>
              {file ? (<CheckCircle className='w-8 h-8 text-green-700'/>) : (<CloudUpload className='w-8 h-8 text-softGray'/>)}
                    
                    <div className='text-softGray'>
                        <h4 className='text-sm md:text-base'>{file ? "File Selected" : "Uploud File"}</h4>
                        <p className='text-xs md:text-sm'>{file ? `${file.name} . ${(file.size /1024).toFixed(1)} KB`: "jpg, png, pdf, max. 5MB"}</p>
                    </div>
                    <input onChange={handleChange} type="file" className='hidden' ref={fileInputRef} />
              </div>
            </div>
            <button className='w-full flex items-center justify-center gap-3 p-3 rounded bg-deepNavy text-whiteSmoke mb-4'>
                <Send className='w-5 h-5'/>
                <p className='text-sm font-medium'>Kirim Pesan</p>
            </button>
            <div className='flex items-center gap-2'>
                <ShieldCheck className='w-4 h-4 text-oceanBlue'/>
                <p className='text-xs text-oceanBlue'>Kami akan merespon pesan anda secepat mungkin</p>
            </div>
        </div>
      </div>
    </section>
  )
}

export default Information