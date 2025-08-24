import React from 'react'

const Container = ({children , className}) => {
  return (
 <div className={`max-w-[1140px] m-auto px-3 sm:px-4 ${className}`}>{children}</div>
  )
}

export default Container
