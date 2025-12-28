import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-20">
  <div className="max-w-7xl mx-auto px-10 py-8 grid grid-cols-1 md:grid-cols-4 gap-10">
    
    {/* Brand */}
    <div>
      <h3 className="text-2xl font-semibold text-black">SmartBank</h3>
      <p className="mt-2 text-sm text-gray-800">
        Secure and data-driven digital banking platform.
      </p>
    </div>

    {/* Product */}
    <div>
      <h4 className="text-2xl font-semibold text-black">Product</h4>
      <ul className="space-y-2 text-sm text-gray-800 mt-2">
        <li>Features</li>
        <li>Pricing</li>
        <li>Security</li>
      </ul>
    </div>

    {/* Company */}
    <div>
      <h4 className="text-2xl font-semibold text-black">Company</h4>
      <ul className="space-y-2 text-sm text-gray-800 mt-2">
        <li>About</li>
        <li>Careers</li>
        <li>Blog</li>
      </ul>
    </div>

    {/* Legal */}
    <div>
      <h4 className="text-2xl font-semibold text-black">Legal</h4>
      <ul className="space-y-2 text-sm text-gray-800 mt-2">
        <li>Privacy Policy</li>
        <li>Terms of Service</li>
      </ul>
    </div>

  </div>

  {/* Bottom */}
  <div className="border-t border-gray-200 py-4 text-center text-sm text-gray-700">
    © 2025 SmartBank. All rights reserved.
  </div>
</footer>

  )
}

export default Footer