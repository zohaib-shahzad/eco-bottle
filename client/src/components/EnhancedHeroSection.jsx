import React, { useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useSearchParams } from 'react-router-dom'
import { ParallaxProvider, Parallax } from 'react-scroll-parallax'

const BottleAnimation = () => (
  <motion.div
    animate={{
      rotateY: [0, 360],
      transition: { duration: 2, repeat: Infinity, ease: "linear" }
    }}
    className="w-32 h-32 mb-8 text-6xl"
  >
    🌿
  </motion.div>
)

const EnhancedHeroSection = () => {
  const [searchParams] = useSearchParams()
  const variant = searchParams.get('variant') || 'A'
  const [isHovered, setIsHovered] = useState(false)

  const headlines = {
    A: 'Eco-Friendly Hydration for a Sustainable Future',
    B: 'Join the Zero-Waste Revolution with EcoBottle'
  }

  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8])

  return (
    <ParallaxProvider>
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{ opacity }}
        className="relative h-screen overflow-hidden"
      >
        {/* Parallax Background */}
        <motion.div
          className="absolute inset-0 z-0"
          style={{
            background: 'linear-gradient(to right, #2E8B57, #3CB371)',
            y
          }}
        />
        
        {/* Floating Eco Elements */}
        <motion.div
          className="absolute w-full h-full"
          style={{ scale }}
        >
          <motion.div
            animate={{
              y: [0, -20, 0],
              transition: { duration: 3, repeat: Infinity }
            }}
            className="absolute top-1/4 left-1/4 text-white opacity-20 text-6xl"
          >
            ♻️
          </motion.div>
          <motion.div
            animate={{
              y: [0, 20, 0],
              transition: { duration: 4, repeat: Infinity }
            }}
            className="absolute bottom-1/4 right-1/4 text-white opacity-20 text-6xl"
          >
            🌱
          </motion.div>
        </motion.div>

        {/* Main Content */}
        <div className="relative z-10 h-full flex items-center justify-center text-white">
          <div className="container mx-auto px-4 text-center">
            <Parallax translateY={[-20, 20]}>
              <BottleAnimation />
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-6xl font-bold mb-6"
              >
                {headlines[variant]}
              </motion.h1>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-xl mb-8"
              >
                Premium water bottles made from recycled materials
              </motion.p>
              <motion.button
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 20px rgba(255,255,255,0.4)"
                }}
                whileTap={{ scale: 0.95 }}
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
                className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold text-lg shadow-lg transition-all duration-300"
              >
                Shop Now
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -10 }}
                  className="ml-2"
                >
                  →
                </motion.span>
              </motion.button>
            </Parallax>
          </div>
        </div>
      </motion.section>
    </ParallaxProvider>
  )
}

export default EnhancedHeroSection