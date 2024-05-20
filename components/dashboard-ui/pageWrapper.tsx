import classNames from 'classnames'
import React, { ReactNode } from 'react'

export const PageWrapper = ({children, toggleCollapse}: {children: ReactNode, toggleCollapse: boolean}) => {

    const pageStyle = classNames('bg-slate-50 flex-grow text-black p-2 mt-16',
    {        
        ['sm:pl-[18rem]']: !toggleCollapse,
        ['sm:pl-[5.6rem]']: toggleCollapse        
    })
  return (
    <div className={pageStyle}>
        {children}
    </div>
  )
}
