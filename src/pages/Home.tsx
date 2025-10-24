import { motion } from 'framer-motion'

function Home() {
  const cards = [
    { id: 1, title: 'React 18', desc: '最新的 React 版本,带来并发特性', icon: '⚛️' },
    { id: 2, title: 'Vite', desc: '极速的构建工具和开发服务器', icon: '⚡' },
    { id: 3, title: 'TypeScript', desc: '类型安全的 JavaScript 超集', icon: '📘' },
    { id: 4, title: 'Framer Motion', desc: '强大的动画库', icon: '🎬' },
    { id: 5, title: 'TailwindCSS', desc: '实用优先的 CSS 框架', icon: '🎨' },
    { id: 6, title: 'React Router', desc: '声明式路由管理', icon: '🛣️' },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  }

  return (
    <div className="text-white">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          欢迎来到 React Demo
        </h1>
        <p className="text-xl text-gray-300">
          使用现代化技术栈构建的精美应用
        </p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
      >
        {cards.map((card) => (
          <motion.div
            key={card.id}
            variants={item}
            whileHover={{ scale: 1.05, rotate: 1 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl p-6 shadow-xl hover:shadow-2xl transition-shadow cursor-pointer border border-white border-opacity-20"
          >
            <div className="text-5xl mb-4">{card.icon}</div>
            <h3 className="text-2xl font-bold mb-2">{card.title}</h3>
            <p className="text-gray-300">{card.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="text-center mt-12"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-shadow"
        >
          开始探索
        </motion.button>
      </motion.div>
    </div>
  )
}

export default Home