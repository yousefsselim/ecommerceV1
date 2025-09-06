import React from 'react'

export default function SectionTitle({ title, subtitle }: { title: string, subtitle: string }) {
    return (
        <div className='mb-10'>
            <h2 className='
        ps-9
        Section-title
          font-semibold
          text-red-500
           mb-5
           relative
           before:content-[""]
           before:absolute
           before:top-1/2
           before:start-0
           before:-translate-y-1/2
           before:w-5 
           before:h-10
           before:bg-red-500
           before:rounded-s
           
           '>
                {title}
            </h2>
            <span className='text-4xl font-simibold mb-20'>{subtitle}</span>
        </div>
    )
}