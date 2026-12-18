import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const curRef = useRef(null);
  const ringRef = useRef(null);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    if (isTouch) return undefined;

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let rafId = null;

    const handleMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      setVisible(true);
      if (curRef.current) {
        curRef.current.style.left = `${mx}px`;
        curRef.current.style.top = `${my}px`;
      }
      if (rx < -50 && ry < -50) {
        rx = mx;
        ry = my;
      }
    };

    const handleLeave = () => {
      setVisible(false);
    };

    const animRing = () => {
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.left = `${rx}px`;
        ringRef.current.style.top = `${ry}px`;
      }
      rafId = requestAnimationFrame(animRing);
    };

    const handleOver = (e) => {
      if (e.target.closest('a,button,.service-card,.work-card,.proj-card,.cert-item')) {
        setHovering(true);
      }
    };

    const handleOut = (e) => {
      if (e.target.closest('a,button,.service-card,.work-card,.proj-card,.cert-item')) {
        setHovering(false);
      }
    };

    document.addEventListener('mousemove', handleMove);
    document.documentElement.addEventListener('mouseleave', handleLeave);
    window.addEventListener('blur', handleLeave);
    document.addEventListener('mouseover', handleOver);
    document.addEventListener('mouseout', handleOut);
    rafId = requestAnimationFrame(animRing);

    return () => {
      document.removeEventListener('mousemove', handleMove);
      document.documentElement.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('blur', handleLeave);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseout', handleOut);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div
        className="cursor"
        ref={curRef}
        style={{ opacity: visible ? 1 : 0 }}
        aria-hidden="true"
      />
      <div
        className={`cursor-ring ${hovering ? 'active' : ''}`}
        ref={ringRef}
        style={{ opacity: visible ? 1 : 0 }}
        aria-hidden="true"
      />
    </>
  );
}
