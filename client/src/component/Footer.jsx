import React from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { MdTaskAlt } from 'react-icons/md'
import { FaHeart } from 'react-icons/fa'

function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-5">

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-[#2A7B9B] to-[#57C785] p-2 rounded-lg">
              <MdTaskAlt className="text-white text-2xl" />
            </div>

            <div>
              <h2 className="font-bold text-gray-800 text-sm">
                AI Task Manager
              </h2>
              <p className="text-xs text-gray-500">
                Smart task management with AI
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm text-gray-600">
            <a href="/" className="hover:text-[#2A7B9B] transition-colors">
              Home
            </a>
            <a
              href="https://github.com/MdAffanAlam"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#2A7B9B] transition-colors"
            >
              About
            </a>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="https://github.com/MdAffanAlam"
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 hover:text-[#2A7B9B] transition-colors text-xl"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 hover:text-[#2A7B9B] transition-colors text-xl"
            >
              <FaLinkedinIn />
            </a>
          </div>

        </div>
        
        <div className="border-t border-gray-100 mt-5 pt-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-500">
          <p>
            © {new Date().getFullYear()} AI Task Manager. All rights reserved.
          </p>

          <p className="flex items-center gap-1">
            Made with <FaHeart className="text-red-500" /> using React & AI
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer