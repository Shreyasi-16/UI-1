import React from 'react'

const Header = () => {
  return (
   <div className="sticky top-0 z-50 bg-white">
  <div className="flex items-center justify-between gap-4 px-10 py-6">
    <button className="rounded-full bg-black text-white px-5 py-2">
      TARGET AUDIENCE
    </button>
    <button className="rounded-full bg-gray-200 px-5 py-2">
      DIGITAL BANKING PLATFORM
    </button>
  </div>
</div>

  )
}

export default Header