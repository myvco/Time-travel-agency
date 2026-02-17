import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const posX = useRef(0);
  const posY = useRef(0);
  const mouseX = useRef(0);
  const mouseY = useRef(0);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const handleMouseMove = (e) => {
      mouseX.current = e.clientX;
      mouseY.current = e.clientY;
    };

    const animateCursor = () => {
      // Smooth follow with easing
      gsap.to(
        { x: posX.current, y: posY.current },
        {
          x: mouseX.current,
          y: mouseY.current,
          duration: 0.6,
          ease: 'power2.out',
          onUpdate: function() {
            posX.current = this.targets()[0].x;
            posY.current = this.targets()[0].y;
            cursor.style.left = posX.current + 'px';
            cursor.style.top = posY.current + 'px';
          },
        }
      );

      requestAnimationFrame(animateCursor);
    };

    // Hide default cursor
    document.body.style.cursor = 'none';

    // Start animation loop
    animateCursor();

    // Add event listener
    document.addEventListener('mousemove', handleMouseMove);

    // Show/hide custom cursor
    document.addEventListener('mouseenter', () => {
      gsap.to(cursor, { opacity: 1, duration: 0.3 });
    });

    document.addEventListener('mouseleave', () => {
      gsap.to(cursor, { opacity: 0, duration: 0.3 });
    });

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.body.style.cursor = 'auto';
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed pointer-events-none"
      style={{
        width: '40px',
        height: '40px',
        left: '0px',
        top: '0px',
        zIndex: 9999,
        transform: 'translate(-50%, -50%)',
        opacity: 1,
      }}
    >
      {/* Dinosaur Emoji as Cursor */}
      <div
        style={{
          fontSize: '32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          height: '100%',
          animation: 'dino-bounce 0.6s ease-in-out infinite',
        }}
      >
        🦕
      </div>

      {/* Trail effect */}
      <div
        style={{
          position: 'absolute',
          width: '8px',
          height: '8px',
          backgroundColor: 'rgba(232, 197, 71, 0.4)',
          borderRadius: '50%',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }}
      ></div>

      {/* Glow effect */}
      <div
        style={{
          position: 'absolute',
          width: '30px',
          height: '30px',
          backgroundColor: 'rgba(232, 197, 71, 0.1)',
          borderRadius: '50%',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          filter: 'blur(8px)',
          pointerEvents: 'none',
        }}
      ></div>

      <style>{`
        @keyframes dino-bounce {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }
      `}</style>
    </div>
  );
};

export default CustomCursor;

