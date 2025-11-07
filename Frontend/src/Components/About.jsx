import React from 'react'

const About = () => {

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <header className="bg-white shadow p-4 mb-6">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">Book Store</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-semibold mb-4">About Us</h2>

        <p className="text-gray-600 mb-4">
          Welcome to our Book Store — your one-stop destination for finding the best books across different genres. Whether you're a student, a reader who loves fiction, or a professional looking to expand your knowledge, we provide a wide variety of books for everyone.
        </p>

        <p className="text-gray-600 mb-4">
          We believe that reading is not just a hobby, it's a journey of learning, imagination, and growth. Our goal is to make books easily accessible to all, and help people discover new authors, new knowledge, and new worlds.
        </p>

        <p className="text-gray-600 mb-4">
          Our platform offers smooth browsing, detailed book descriptions, fast ordering, and a user-friendly shopping experience. We constantly update our collection so you never miss out on new releases.
        </p>

        <p className="text-gray-600">
          Thank you for visiting our store and being a part of our reading community. Keep reading, keep learning!
        </p>
      </main>
    </div>
  );

}

export default About