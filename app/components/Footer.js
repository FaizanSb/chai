import React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  return (
    <div className="text-center p-4 bg-gray-800 text-white">
      Copyright © {currentYear} BuyMeaChai! | All rights reserved.
    </div>
  )
}

export default Footer
