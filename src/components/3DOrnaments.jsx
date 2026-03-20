import { motion } from 'framer-motion'

// Floating 3D Cube
export function FloatingCube({ className, delay = 0, size = 60 }) {
  return (
    <motion.div
      className={`absolute ${className}`}
      style={{ width: size, height: size }}
      animate={{
        rotateX: [0, 360],
        rotateY: [0, 360],
        y: [0, -20, 0],
      }}
      transition={{
        duration: 20,
        delay,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      <div className="relative w-full h-full" style={{ transformStyle: 'preserve-3d' }}>
        <div className="absolute inset-0 border-2 border-primary/30 bg-primary/5"
          style={{ transform: 'translateZ(30px)' }} />
        <div className="absolute inset-0 border-2 border-primary/30 bg-primary/5"
          style={{ transform: 'rotateY(90deg) translateZ(30px)' }} />
        <div className="absolute inset-0 border-2 border-primary/30 bg-primary/5"
          style={{ transform: 'rotateY(180deg) translateZ(30px)' }} />
        <div className="absolute inset-0 border-2 border-primary/30 bg-primary/5"
          style={{ transform: 'rotateY(-90deg) translateZ(30px)' }} />
        <div className="absolute inset-0 border-2 border-primary/30 bg-primary/5"
          style={{ transform: 'rotateX(90deg) translateZ(30px)' }} />
        <div className="absolute inset-0 border-2 border-primary/30 bg-primary/5"
          style={{ transform: 'rotateX(-90deg) translateZ(30px)' }} />
      </div>
    </motion.div>
  )
}

// Floating 3D Sphere
export function FloatingSphere({ className, delay = 0, size = 80 }) {
  return (
    <motion.div
      className={`absolute rounded-full ${className}`}
      style={{
        width: size,
        height: size,
        background: 'radial-gradient(circle at 30% 30%, rgba(245, 158, 11, 0.3), transparent 70%)',
        boxShadow: 'inset -10px -10px 20px rgba(245, 158, 11, 0.1), inset 10px 10px 20px rgba(255, 255, 255, 0.1)',
      }}
      animate={{
        scale: [1, 1.1, 1],
        y: [0, -30, 0],
        rotate: [0, 180, 360],
      }}
      transition={{
        duration: 8,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  )
}

// Floating Pyramid
export function FloatingPyramid({ className, delay = 0, size = 70 }) {
  return (
    <motion.div
      className={`absolute ${className}`}
      style={{ width: size, height: size }}
      animate={{
        rotateY: [0, 360],
        y: [0, -25, 0],
      }}
      transition={{
        duration: 15,
        delay,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <polygon
          points="50,10 90,90 10,90"
          fill="rgba(245, 158, 11, 0.1)"
          stroke="rgba(245, 158, 11, 0.3)"
          strokeWidth="2"
        />
        <polygon
          points="50,10 70,50 30,50"
          fill="rgba(245, 158, 11, 0.2)"
          stroke="rgba(245, 158, 11, 0.4)"
          strokeWidth="2"
        />
      </svg>
    </motion.div>
  )
}

// Floating Ring
export function FloatingRing({ className, delay = 0, size = 100 }) {
  return (
    <motion.div
      className={`absolute rounded-full ${className}`}
      style={{
        width: size,
        height: size,
        border: '2px solid rgba(245, 158, 11, 0.3)',
        boxShadow: '0 0 20px rgba(245, 158, 11, 0.1), inset 0 0 20px rgba(245, 158, 11, 0.1)',
      }}
      animate={{
        rotateX: [0, 360],
        rotateY: [0, 180],
        scale: [1, 1.05, 1],
      }}
      transition={{
        duration: 12,
        delay,
        repeat: Infinity,
        ease: 'linear',
      }}
    />
  )
}

// Particle Field
export function ParticleField({ count = 50 }) {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 1,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
  }))

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-primary/20"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -100],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}

// 3D Grid Background
export function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(245, 158, 11, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(245, 158, 11, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          transform: 'perspective(500px) rotateX(60deg) translateY(-100px) translateZ(-200px)',
          transformOrigin: 'center top',
        }}
      />
    </div>
  )
}
