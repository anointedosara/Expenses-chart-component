import Image from 'next/image'
import React from 'react'

function Balance() {
  return (
    <section className='flex text-white bg-red-500 items-center justify-between p-5 sm:p-6 rounded-2xl'>
        <div>
            <p className='text-[14px]'>My balance</p>
        <h1 className='mt-2 text-[25px] font-normal'>$921.48</h1>
        </div>
        <Image src="logo.svg" width={60} height={60} alt='' />
    </section>
  )
}

export default Balance