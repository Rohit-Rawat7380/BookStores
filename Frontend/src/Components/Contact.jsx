import React from 'react'

const Contact = () => {
  return (
  
    <div className="bg-gray-100 min-h-screen p-8">
      <header className="bg-white shadow p-4 mb-6">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">Book Store</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
        <p className="text-gray-600 mb-6">Have questions about our books? Get in touch!</p>

        <form className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-1">Your Name</label>
            <input type="text" className="w-full border p-2 rounded" placeholder="Enter your name" />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Your Email</label>
            <input type="email" className="w-full border p-2 rounded" placeholder="Enter your email" />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Message</label>
            <textarea className="w-full border p-2 rounded h-32" placeholder="Your message..."></textarea>
          </div>

          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Send Message</button>
        </form>

        <div className="mt-8 text-gray-600">
          <p>Email: support@bookstore.com</p>
          <p>Phone: +91 9876543210</p>
        </div>
      </main>
    </div>  
  
  ) ;
}

export default Contact