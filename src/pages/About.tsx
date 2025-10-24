import { motion } from 'framer-motion'

function About() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      transition={{ duration: 0.5 }}
      className="text-white max-w-4xl mx-auto"
    >
      <motion.h1
        initial={{ y: -50 }}
        animate={{ y: 0 }}
        className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent"
      >
        关于本项目
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl p-8 shadow-xl border border-white border-opacity-20"
      >
        <div className="space-y-6">
          <motion.section
            whileHover={{ scale: 1.02 }}
            className="p-6 bg-gradient-to-r from-blue-500 to-purple-500 bg-opacity-20 rounded-lg"
          >
            <h2 className="text-2xl font-bold mb-3">🎯 项目介绍</h2>
            <p className="text-gray-200 leading-relaxed">
              这是一个使用现代化前端技术栈构建的演示项目,展示了 React 18、Vite、TypeScript、
              Framer Motion、TailwindCSS 和 React Router 的强大功能和优雅集成。
            </p>
          </motion.section>

          <motion.section
            whileHover={{ scale: 1.02 }}
            className="p-6 bg-gradient-to-r from-purple-500 to-pink-500 bg-opacity-20 rounded-lg"
          >
            <h2 className="text-2xl font-bold mb-3">✨ 技术特性</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-200">
              <li>React 18 的并发特性和自动批处理</li>
              <li>Vite 的极速热更新和构建</li>
              <li>TypeScript 提供的类型安全</li>
              <li>Framer Motion 的流畅动画效果</li>
              <li>TailwindCSS 的快速样式开发</li>
              <li>React Router 的声明式路由管理</li>
            </ul>
          </motion.section>

          <motion.section
            whileHover={{ scale: 1.02 }}
            className="p-6 bg-gradient-to-r from-green-500 to-teal-500 bg-opacity-20 rounded-lg"
          >
            <h2 className="text-2xl font-bold mb-3">🚀 开始使用</h2>
            <div className="space-y-2 text-gray-200">
              <p>1. 安装依赖: <code className="bg-black bg-opacity-40 px-2 py-1 rounded">npm install</code></p>
              <p>2. 启动开发服务器: <code className="bg-black bg-opacity-40 px-2 py-1 rounded">npm run dev</code></p>
              <p>3. 构建生产版本: <code className="bg-black bg-opacity-40 px-2 py-1 rounded">npm run build</code></p>
            </div>
          </motion.section>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default About