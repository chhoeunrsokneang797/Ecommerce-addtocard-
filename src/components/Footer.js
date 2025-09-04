import React from 'react'

const Footer = () => {
  return (
    // <!-- Footer Section -->
    <div class="footer-end mt-5 bg-gray-800 text-white">
      <div class="container mx-auto py-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* <!-- Menu Section --> */}
          <div>
            <h4 class="text-lg font-bold">Menu</h4>
            <ul class="mt-2 space-y-2">
              <li><a href="#" class="hover:underline">Home</a></li>
              <li><a href="#" class="hover:underline">About</a></li>
              <li><a href="#" class="hover:underline">Services</a></li>
              <li><a href="#" class="hover:underline">Project</a></li>
            </ul>
          </div>
          
          {/* <!-- Sponsor Section --> */}
          <div>
            <h4 class="text-lg font-bold">Sponsor</h4>
            <ul class="mt-2 space-y-2">
              <li><a href="#" class="hover:underline">Google</a></li>
              <li><a href="#" class="hover:underline">Facebook</a></li>
              <li><a href="#" class="hover:underline">Twitter</a></li>
              <li><a href="#" class="hover:underline">TikTok</a></li>
            </ul>
          </div>
          
          {/* <!-- Contact Section --> */}
          <div>
            <h4 class="text-lg font-bold">Contact</h4>
            <form action="" class="mt-2 space-y-2">
              <input type="email" class="w-full p-2 rounded bg-gray-700 text-white placeholder-gray-400" placeholder="Your Email..." />
              <input type="text" class="w-full p-2 rounded bg-gray-700 text-white placeholder-gray-400" placeholder="Message..." />
              <button type="submit" class="w-full p-2 bg-blue-500 rounded hover:bg-blue-600">Send</button>
            </form>
          </div>
          
        </div>
      </div>
    </div>
    
  )
}

export default Footer