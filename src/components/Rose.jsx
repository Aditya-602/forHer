import { useMemo } from "react";
import { motion } from "framer-motion";

const generateGlitterParticles = () =>
  Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    delay: Math.random() * 3,
    duration: Math.random() * 2 + 1.5,
  }));

const generateStars = () =>
  Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 8 + 4,
    delay: Math.random() * 2,
    duration: Math.random() * 3 + 2,
  }));

const generateSparkleTrails = () =>
  Array.from({ length: 8 }, (_, i) => {
    const angle = (i / 8) * Math.PI * 2;
    const radius = 250 + Math.random() * 100;
    return { angle, radius, duration: 3 + Math.random() * 2 };
  });

const generatePetalSparkles = () =>
  Array.from({ length: 20 }, (_, i) => {
    const angle = (i / 20) * Math.PI * 2;
    const radius = 80 + Math.random() * 150;
    const size = Math.random() * 6 + 3;
    return { angle, radius, size, duration: 1.5 + Math.random() * 1.5 };
  });

const generateDiamondGlitter = () =>
  Array.from({ length: 12 }, () => {
    const angle = Math.random() * Math.PI * 2;
    const radius = 50 + Math.random() * 180;
    const size = Math.random() * 4 + 2;
    return { angle, radius, size, duration: 2 + Math.random() * 2 };
  });

const generateTextGlitter = () =>
  Array.from({ length: 6 }, (_, i) => ({
    left: 20 + i * 12,
    top: Math.random() * 80,
  }));

const Rose = () => {

  const glitterParticles = useMemo(() => generateGlitterParticles(), []);
  const stars = useMemo(() => generateStars(), []);
  const sparkleTrails = useMemo(() => generateSparkleTrails(), []);
  const petalSparkles = useMemo(() => generatePetalSparkles(), []);
  const diamondGlitter = useMemo(() => generateDiamondGlitter(), []);
  const textGlitter = useMemo(() => generateTextGlitter(), []);

  return (
    <div
      style={{
        position: "relative",
        width: "100vw",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background:
          "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #0a0a0a 100%)",
        willChange: "transform",
      }}
    >

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: "600px",
            height: "600px",
            background: "rgba(225, 29, 72, 0.2)",
            borderRadius: "50%",
            filter: "blur(120px)",
          }}
        ></div>
      </div>


      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        {glitterParticles.map((particle) => (
          <motion.div
            key={`glitter-${particle.id}`}
            style={{
              position: "absolute",
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              borderRadius: "50%",
              background: "radial-gradient(circle, #fff, #ffd700)",
              boxShadow: "0 0 10px #ffd700, 0 0 20px #ffd700",
              willChange: "opacity, transform",
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay + 1,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>


      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        {stars.map((star) => (
          <motion.div
            key={`star-${star.id}`}
            style={{
              position: "absolute",
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              willChange: "opacity, transform",
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              rotate: [0, 180, 360],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay + 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <svg width="100%" height="100%" viewBox="0 0 100 100">
              <defs>
                <radialGradient id={`starGrad-${star.id}`}>
                  <stop offset="0%" stopColor="#fff" />
                  <stop offset="50%" stopColor="#ffd700" />
                  <stop offset="100%" stopColor="#ff69b4" />
                </radialGradient>
                <filter id={`starGlow-${star.id}`}>
                  <feGaussianBlur stdDeviation="3" />
                  <feComponentTransfer>
                    <feFuncA type="linear" slope="2" />
                  </feComponentTransfer>
                </filter>
              </defs>
              <path
                d="M 50 20 L 55 45 L 80 50 L 55 55 L 50 80 L 45 55 L 20 50 L 45 45 Z"
                fill={`url(#starGrad-${star.id})`}
                filter={`url(#starGlow-${star.id})`}
              />
            </svg>
          </motion.div>
        ))}
      </div>


      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        {sparkleTrails.map((trail, i) => (
          <motion.div
            key={`trail-${i}`}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "radial-gradient(circle, #fff, #ff69b4)",
              boxShadow: "0 0 15px #ff69b4, 0 0 30px #ff1744",
              willChange: "opacity, transform",
            }}
            animate={{
              x: [
                Math.cos(trail.angle) * trail.radius,
                Math.cos(trail.angle + 0.5) * (trail.radius + 50),
                Math.cos(trail.angle + 1) * trail.radius,
              ],
              y: [
                Math.sin(trail.angle) * trail.radius,
                Math.sin(trail.angle + 0.5) * (trail.radius + 50),
                Math.sin(trail.angle + 1) * trail.radius,
              ],
              opacity: [0, 1, 0],
              scale: [0.5, 1.5, 0.5],
            }}
            transition={{
              duration: trail.duration,
              delay: 2 + i * 0.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>


      <motion.svg
        width="800"
        height="800"
        viewBox="0 0 800 800"
        style={{ position: "relative", zIndex: 10, willChange: "transform" }}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{
          scale: 1,
          opacity: 1,
        }}
        transition={{
          duration: 1.5,
          ease: "easeOut",
        }}
      >
        {/* Define Gradients */}
        <defs>

          <radialGradient id="outerPetalGrad" cx="40%" cy="40%">
            <stop offset="0%" stopColor="#ff1744" stopOpacity="1" />
            <stop offset="40%" stopColor="#c62828" stopOpacity="1" />
            <stop offset="70%" stopColor="#8b0000" stopOpacity="1" />
            <stop offset="100%" stopColor="#5a0000" stopOpacity="0.9" />
          </radialGradient>

          {/* Crimson gradient for middle petals */}
          <radialGradient id="middlePetalGrad" cx="35%" cy="35%">
            <stop offset="0%" stopColor="#ff4569" stopOpacity="1" />
            <stop offset="50%" stopColor="#dc143c" stopOpacity="1" />
            <stop offset="100%" stopColor="#a00000" stopOpacity="1" />
          </radialGradient>

          {/* Pink highlight gradient for inner petals */}
          <radialGradient id="innerPetalGrad" cx="30%" cy="30%">
            <stop offset="0%" stopColor="#ffb3c1" stopOpacity="1" />
            <stop offset="30%" stopColor="#ff6b9d" stopOpacity="1" />
            <stop offset="70%" stopColor="#e91e63" stopOpacity="1" />
            <stop offset="100%" stopColor="#c2185b" stopOpacity="1" />
          </radialGradient>

          {/* Center gradient */}
          <radialGradient id="centerGrad" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#ffe135" stopOpacity="1" />
            <stop offset="40%" stopColor="#ffb300" stopOpacity="1" />
            <stop offset="100%" stopColor="#ff6f00" stopOpacity="1" />
          </radialGradient>

          {/* Shadow gradient */}
          <radialGradient id="shadowGrad" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          {/* Leaf gradient */}
          <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2e7d32" stopOpacity="1" />
            <stop offset="50%" stopColor="#1b5e20" stopOpacity="1" />
            <stop offset="100%" stopColor="#0d3d13" stopOpacity="1" />
          </linearGradient>

          {/* Glow filter */}
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Soft shadow */}
          <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="8" />
            <feOffset dx="0" dy="8" result="offsetblur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.5" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Shimmer gradient */}
          <linearGradient id="shimmerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#ffd700" stopOpacity="1" />
            <stop offset="100%" stopColor="#ff69b4" stopOpacity="0.8" />
          </linearGradient>

          {/* Sparkle filter */}
          <filter id="sparkle">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feFlood floodColor="#fff" result="white" />
            <feComposite
              in="white"
              in2="blur"
              operator="in"
              result="softLight"
            />
            <feMerge>
              <feMergeNode in="softLight" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Glow */}
          <filter id="intenseGlow">
            <feGaussianBlur stdDeviation="6" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Stem */}
        <g filter="url(#softShadow)">
          <motion.path
            d="M 400 650 Q 380 700 370 800"
            stroke="url(#leafGrad)"
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
          />
        </g>

        {/* Leaves */}
        <motion.g
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <ellipse
            cx="340"
            cy="660"
            rx="40"
            ry="20"
            fill="url(#leafGrad)"
            transform="rotate(-45 340 660)"
            filter="url(#softShadow)"
          />
          <ellipse
            cx="420"
            cy="680"
            rx="45"
            ry="22"
            fill="url(#leafGrad)"
            transform="rotate(30 420 680)"
            filter="url(#softShadow)"
          />
        </motion.g>

        {/* Base shadow */}
        <ellipse
          cx="400"
          cy="420"
          rx="220"
          ry="40"
          fill="url(#shadowGrad)"
          opacity="0.6"
        />

        {/* Outer Petals */}
        <g filter="url(#glow)">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <motion.path
              key={`outer-${i}`}
              d={`M 400 400 Q ${420 + Math.cos((i * Math.PI) / 4) * 180} ${380 + Math.sin((i * Math.PI) / 4) * 180}, ${400 + Math.cos((i * Math.PI) / 4) * 200} ${400 + Math.sin((i * Math.PI) / 4) * 200} Q ${380 + Math.cos((i * Math.PI) / 4) * 180} ${420 + Math.sin((i * Math.PI) / 4) * 180}, 400 400`}
              fill="url(#outerPetalGrad)"
              stroke="#5a0000"
              strokeWidth="1"
              opacity="0.95"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.95 }}
              transition={{
                delay: i * 0.1,
                duration: 1.5,
                ease: "easeOut",
              }}
              style={{ transformOrigin: "400px 400px" }}
            />
          ))}
        </g>

        {/* Middle Petals */}
        <g filter="url(#glow)">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <motion.path
              key={`middle-${i}`}
              d={`M 400 400 Q ${415 + Math.cos((i * Math.PI) / 4 + 0.4) * 130} ${385 + Math.sin((i * Math.PI) / 4 + 0.4) * 130}, ${400 + Math.cos((i * Math.PI) / 4 + 0.4) * 150} ${400 + Math.sin((i * Math.PI) / 4 + 0.4) * 150} Q ${385 + Math.cos((i * Math.PI) / 4 + 0.4) * 130} ${415 + Math.sin((i * Math.PI) / 4 + 0.4) * 130}, 400 400`}
              fill="url(#middlePetalGrad)"
              stroke="#a00000"
              strokeWidth="0.5"
              opacity="0.9"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.9 }}
              transition={{
                delay: 0.8 + i * 0.08,
                duration: 1.3,
                ease: "easeOut",
              }}
              style={{ transformOrigin: "400px 400px" }}
            />
          ))}
        </g>

        {/* Inner Petals */}
        <g filter="url(#glow)">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <motion.path
              key={`inner-${i}`}
              d={`M 400 400 Q ${410 + Math.cos((i * Math.PI) / 3) * 75} ${390 + Math.sin((i * Math.PI) / 3) * 75}, ${400 + Math.cos((i * Math.PI) / 3) * 90} ${400 + Math.sin((i * Math.PI) / 3) * 90} Q ${390 + Math.cos((i * Math.PI) / 3) * 75} ${410 + Math.sin((i * Math.PI) / 3) * 75}, 400 400`}
              fill="url(#innerPetalGrad)"
              stroke="#c2185b"
              strokeWidth="0.5"
              opacity="0.95"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.95 }}
              transition={{
                delay: 1.5 + i * 0.1,
                duration: 1,
                ease: "easeOut",
              }}
              style={{ transformOrigin: "400px 400px" }}
            />
          ))}
        </g>

        {/* Center of the rose */}
        <motion.g
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.8 }}
        >
          <circle
            cx="400"
            cy="400"
            r="35"
            fill="url(#centerGrad)"
            filter="url(#glow)"
          />

          {/* Stamen details */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
            <circle
              key={`stamen-${i}`}
              cx={400 + Math.cos((i * Math.PI) / 6) * 18}
              cy={400 + Math.sin((i * Math.PI) / 6) * 18}
              r="3"
              fill="#8b4513"
              opacity="0.8"
            />
          ))}
        </motion.g>

        {/* Highlight spots */}
        <g opacity="0.6">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <ellipse
              key={`highlight-${i}`}
              cx={400 + Math.cos((i * Math.PI) / 4) * 140}
              cy={400 + Math.sin((i * Math.PI) / 4) * 140}
              rx="15"
              ry="25"
              fill="#ff8a9a"
              opacity="0.4"
              transform={`rotate(${i * 45} ${400 + Math.cos((i * Math.PI) / 4) * 140} ${400 + Math.sin((i * Math.PI) / 4) * 140})`}
              filter="url(#glow)"
            />
          ))}
        </g>

        {/* Sparkles on petals */}
        <g>
          {petalSparkles.map((sparkle, i) => (
            <motion.g
              key={`petal-sparkle-${i}`}
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0.5, 1.2, 0.5],
              }}
              transition={{
                duration: sparkle.duration,
                delay: 1.5 + i * 0.08,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <circle
                cx={400 + Math.cos(sparkle.angle) * sparkle.radius}
                cy={400 + Math.sin(sparkle.angle) * sparkle.radius}
                r={sparkle.size}
                fill="url(#shimmerGrad)"
                filter="url(#intenseGlow)"
              />
              {/* star shape */}
              <path
                d={`M ${400 + Math.cos(sparkle.angle) * sparkle.radius} ${400 + Math.sin(sparkle.angle) * sparkle.radius - sparkle.size * 2}
                      L ${400 + Math.cos(sparkle.angle) * sparkle.radius + sparkle.size * 0.5} ${400 + Math.sin(sparkle.angle) * sparkle.radius - sparkle.size * 0.5}
                      L ${400 + Math.cos(sparkle.angle) * sparkle.radius + sparkle.size * 2} ${400 + Math.sin(sparkle.angle) * sparkle.radius}
                      L ${400 + Math.cos(sparkle.angle) * sparkle.radius + sparkle.size * 0.5} ${400 + Math.sin(sparkle.angle) * sparkle.radius + sparkle.size * 0.5}
                      L ${400 + Math.cos(sparkle.angle) * sparkle.radius} ${400 + Math.sin(sparkle.angle) * sparkle.radius + sparkle.size * 2}
                      L ${400 + Math.cos(sparkle.angle) * sparkle.radius - sparkle.size * 0.5} ${400 + Math.sin(sparkle.angle) * sparkle.radius + sparkle.size * 0.5}
                      L ${400 + Math.cos(sparkle.angle) * sparkle.radius - sparkle.size * 2} ${400 + Math.sin(sparkle.angle) * sparkle.radius}
                      L ${400 + Math.cos(sparkle.angle) * sparkle.radius - sparkle.size * 0.5} ${400 + Math.sin(sparkle.angle) * sparkle.radius - sparkle.size * 0.5} Z`}
                fill="#ffffff"
                opacity="0.8"
              />
            </motion.g>
          ))}
        </g>

        {/* Diamond glitter sparkles */}
        <g>
          {diamondGlitter.map((diamond, i) => (
            <motion.polygon
              key={`diamond-${i}`}
              points={`
                  ${400 + Math.cos(diamond.angle) * diamond.radius},${400 + Math.sin(diamond.angle) * diamond.radius - diamond.size * 3}
                  ${400 + Math.cos(diamond.angle) * diamond.radius + diamond.size * 2},${400 + Math.sin(diamond.angle) * diamond.radius}
                  ${400 + Math.cos(diamond.angle) * diamond.radius},${400 + Math.sin(diamond.angle) * diamond.radius + diamond.size * 3}
                  ${400 + Math.cos(diamond.angle) * diamond.radius - diamond.size * 2},${400 + Math.sin(diamond.angle) * diamond.radius}
                `}
              fill="#ffd700"
              filter="url(#intenseGlow)"
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 1, 0.8, 1, 0],
                rotate: [0, 180],
              }}
              transition={{
                duration: diamond.duration,
                delay: 2 + i * 0.12,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                transformOrigin: `${400 + Math.cos(diamond.angle) * diamond.radius}px ${400 + Math.sin(diamond.angle) * diamond.radius}px`,
              }}
            />
          ))}
        </g>

        {/* sparkle center */}
        <motion.g
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ transformOrigin: "400px 400px" }}
        >
          {[0, 1, 2, 3].map((i) => (
            <motion.line
              key={`burst-${i}`}
              x1="400"
              y1="400"
              x2={400 + Math.cos((i * Math.PI) / 2) * 30}
              y2={400 + Math.sin((i * Math.PI) / 2) * 30}
              stroke="url(#shimmerGrad)"
              strokeWidth="2"
              strokeLinecap="round"
              filter="url(#intenseGlow)"
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1.5,
                delay: 2 + i * 0.1,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </motion.g>
      </motion.svg>

      {/* Title overlay with sparkle effect */}
      <motion.div
        style={{
          position: "absolute",
          bottom: "80px",
          textAlign: "center",
          willChange: "opacity, transform",
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <motion.h1
          style={{
            fontSize: "3rem",
            fontWeight: 300,
            color: "#ffe4e6",
            letterSpacing: "0.1em",
            margin: 0,
            textShadow: "0 0 20px #ffd700, 0 0 30px #ff69b4, 0 0 40px #fff",
            position: "relative",
          }}
        >


          {/* Title text */}


          Flower for you


          {/* Title text */}


          {textGlitter.map((glitter, i) => (
            <motion.span
              key={`text-glitter-${i}`}
              style={{
                position: "absolute",
                left: `${glitter.left}%`,
                top: `${glitter.top}%`,
                width: "4px",
                height: "4px",
                borderRadius: "50%",
                background: "#ffd700",
                boxShadow: "0 0 10px #ffd700",
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
              }}
              transition={{
                duration: 1.5,
                delay: 2.5 + i * 0.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </motion.h1>
        <motion.p
          style={{
            color: "rgba(254, 205, 211, 0.6)",
            fontSize: "0.875rem",
            marginTop: "0.5rem",
            letterSpacing: "0.25em",
            textShadow: "0 0 10px #ffd700, 0 0 20px #ff69b4",
          }}
        >

          {/* sub-text */}


          Sub-text

          {/* sub-text */}

        </motion.p>
      </motion.div>
    </div>
  );
};

export default Rose;
