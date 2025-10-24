import { Link, Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'

function Layout() {
  return (
    <div className="min-h-screen">
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-black bg-opacity-30 backdrop-blur-md shadow-lg"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.h1 
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold text-white"
            >
              React Demo
            </motion.h1>
            <div className="flex space-x-6">
              <Link to="/">
                <motion.span 
                  whileHover={{ scale: 1.1, color: '#60a5fa' }}
                  className="text-white hover:text-blue-400 transition-colors"
                >
                  首页
                </motion.span>
              </Link>
              <Link to="/about">
                <motion.span 
                  whileHover={{ scale: 1.1, color: '#60a5fa' }}
                  className="text-white hover:text-blue-400 transition-colors"
                >
                  关于
                </motion.span>
              </Link>
              <Link to="/contact">
                <motion.span 
                  whileHover={{ scale: 1.1, color: '#60a5fa' }}
                  className="text-white hover:text-blue-400 transition-colors"
                >
                  联系
                </motion.span>
              </Link>
            </div>
          </div>
        </div>
      </motion.nav>
      <main className="container mx-auto px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout