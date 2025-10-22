import React from 'react'
import Container from '../../common/Container'
import Title from '../../common/Title'
import SmollTitle from '../../common/SmollTitle'
import { FaPlus } from "react-icons/fa6";

const SpaEtiquette = () => {
  return (
    <>
    <div className="bg-accent py-24 px-3 ">
        <Container>
            <div className="">
                <SmollTitle className={'text-secondary'} smollText={'F.A.QS'}/>
                <Title className={'text-textDark'} titleText={'Spa Etiquette'}/>

                <form action="" className='py-5'>
                    <div className="relative py-2">
                        <input className='w-full text-sm lg:text-xl bg-white py-4 px-7 focus:outline-0 placeholder:text-sm lg:placeholder:text-xl placeholder:text-textDark placeholder:font-gilda' type="text" placeholder='Arriving at The Spa'/>
                        <FaPlus className='size-3 lg:size-5 text-primary absolute top-1/2 right-5 -translate-y-1/2'/>
                    </div>
                    <div className="relative py-2">
                        <input className='w-full text-sm lg:text-xl bg-white py-4 px-7 focus:outline-0 placeholder:text-sm lg:placeholder:text-xl placeholder:text-textDark placeholder:font-gilda' type="text" placeholder='Mobile Phones'/>
                        <FaPlus className='size-3 lg:size-5 text-primary absolute top-1/2 right-5 -translate-y-1/2'/>
                    </div>
                    <div className="relative py-2">
                        <input className='w-full text-sm lg:text-xl bg-white py-4 px-7 focus:outline-0 placeholder:text-sm lg:placeholder:text-xl placeholder:text-textDark placeholder:font-gilda' type="text" placeholder='Valuables'/>
                        <FaPlus className='size-3 lg:size-5 text-primary absolute top-1/2 right-5 -translate-y-1/2'/>
                    </div>
                    <div className="relative py-2">
                        <input className='w-full text-sm lg:text-xl bg-white py-4 px-7 focus:outline-0 placeholder:text-sm lg:placeholder:text-xl placeholder:text-textDark placeholder:font-gilda' type="text" placeholder='Health Matters'/>
                        <FaPlus className='size-3 lg:size-5 text-primary absolute top-1/2 right-5 -translate-y-1/2'/>
                    </div>
                    <div className="relative py-2">
                        <input className='w-full text-sm lg:text-xl bg-white py-4 px-7 focus:outline-0 placeholder:text-sm lg:placeholder:text-xl placeholder:text-textDark placeholder:font-gilda' type="text" placeholder='Children'/>
                        <FaPlus className='size-3 lg:size-5 text-primary absolute top-1/2 right-5 -translate-y-1/2'/>
                    </div>
                    <div className="relative py-2">
                        <input className='w-full text-sm lg:text-xl bg-white py-4 px-7 focus:outline-0 placeholder:text-sm lg:placeholder:text-xl placeholder:text-textDark placeholder:font-gilda' type="text" placeholder='Children'/>
                        <FaPlus className='size-3 lg:size-5 text-primary absolute top-1/2 right-5 -translate-y-1/2'/>
                    </div>
                    <div className="relative py-2">
                        <input className='w-full text-sm lg:text-xl bg-white py-4 px-7 focus:outline-0 placeholder:text-sm lg:placeholder:text-xl placeholder:text-textDark placeholder:font-gilda' type="text" placeholder='Smoking'/>
                        <FaPlus className='size-3 lg:size-5 text-primary absolute top-1/2 right-5 -translate-y-1/2'/>
                    </div>
                </form>
            </div>
        </Container>
    </div>
    </>
  )
}

export default SpaEtiquette