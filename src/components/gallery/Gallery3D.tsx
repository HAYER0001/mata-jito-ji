"use client";

import { Suspense, useRef, useState, useCallback, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture, Environment } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import * as THREE from "three";

// ─── Types ───────────────────────────────────────────────────────────────────

interface ImagePlaneProps {
  url: string;
  position: [number, number, number];
  rotationY: number;
  index: number;
  isHovered: boolean;
  isSelected: boolean;
  onHover: (i: number | null) => void;
  onClick: (url: string, index: number) => void;
}

interface CarouselSceneProps {
  images: string[];
  dragOffset: React.MutableRefObject<number>;
  isDragging: React.MutableRefObject<boolean>;
  onSelect: (url: string, index: number) => void;
}

interface ModalProps {
  url: string | null;
  label: string;
  onClose: () => void;
}

// ─── Image Plane ─────────────────────────────────────────────────────────────

function ImagePlane({
  url,
  position,
  rotationY,
  index,
  isHovered,
  isSelected,
  onHover,
  onClick,
}: ImagePlaneProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const texture = useTexture(url);
  const targetScale = useRef(1);

  texture.colorSpace = THREE.SRGBColorSpace;

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const want = isHovered || isSelected ? 1.1 : 1.0;
    targetScale.current = THREE.MathUtils.lerp(targetScale.current, want, 1 - Math.pow(0.001, delta));
    meshRef.current.scale.setScalar(targetScale.current);
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      rotation={[0, rotationY, 0]}
      onPointerOver={(e) => { e.stopPropagation(); onHover(index); }}
      onPointerOut={() => onHover(null)}
      onClick={(e) => { e.stopPropagation(); onClick(url, index); }}
    >
      <planeGeometry args={[2.8, 1.96]} />
      <meshStandardMaterial
        map={texture}
        transparent
        opacity={isHovered || isSelected ? 1 : 0.88}
        roughness={0.1}
        metalness={0.05}
      />
    </mesh>
  );
}

// ─── Plane Fallback (while texture loads) ────────────────────────────────────

function PlaceholderPlane({
  position,
  rotationY,
}: {
  position: [number, number, number];
  rotationY: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    if (meshRef.current) {
      (meshRef.current.material as THREE.MeshStandardMaterial).opacity =
        0.3 + Math.sin(clock.elapsedTime * 2) * 0.15;
    }
  });
  return (
    <mesh ref={meshRef} position={position} rotation={[0, rotationY, 0]}>
      <planeGeometry args={[2.8, 1.96]} />
      <meshStandardMaterial
        color="#4a4080"
        transparent
        opacity={0.35}
        roughness={0.8}
      />
    </mesh>
  );
}

// ─── Carousel Scene ──────────────────────────────────────────────────────────

function CarouselScene({
  images,
  dragOffset,
  isDragging,
  onSelect,
}: CarouselSceneProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const currentRotation = useRef(0);
  const velocity = useRef(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const { gl } = useThree();

  useEffect(() => {
    gl.domElement.style.cursor = hovered !== null ? "pointer" : "grab";
  }, [hovered, gl]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const target = dragOffset.current;
    const diff = target - currentRotation.current;

    if (!isDragging.current) {
      velocity.current *= Math.pow(0.92, delta * 60);
      dragOffset.current += velocity.current * delta;
    } else {
      velocity.current = diff / Math.max(delta, 0.001) * 0.3;
    }

    currentRotation.current = THREE.MathUtils.lerp(
      currentRotation.current,
      dragOffset.current,
      1 - Math.pow(0.001, delta)
    );

    groupRef.current.rotation.y = currentRotation.current;
  });

  const n = images.length;
  const radius = Math.max(3.5, n * 0.6);

  const handleSelect = useCallback(
    (url: string, i: number) => {
      setSelected(i);
      onSelect(url, i);
    },
    [onSelect]
  );

  return (
    <group ref={groupRef}>
      {images.map((filename, i) => {
        const angle = (i / n) * Math.PI * 2;
        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * radius;
        const url = `/gallery/${filename}`;
        return (
          <Suspense
            key={filename}
            fallback={
              <PlaceholderPlane position={[x, 0, z]} rotationY={angle} />
            }
          >
            <ImagePlane
              url={url}
              position={[x, 0, z]}
              rotationY={angle}
              index={i}
              isHovered={hovered === i}
              isSelected={selected === i}
              onHover={setHovered}
              onClick={handleSelect}
            />
          </Suspense>
        );
      })}

      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} color="#f0e8ff" />
      <pointLight position={[-4, 2, -4]} intensity={0.4} color="#d4a017" />
    </group>
  );
}

// ─── Modal ───────────────────────────────────────────────────────────────────

function GalleryModal({ url, label, onClose }: ModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-2xl" />

      {/* Modal card */}
      <motion.div
        initial={{ scale: 0.82, opacity: 0, y: 24 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.88, opacity: 0, y: 12 }}
        transition={{ type: "spring", damping: 26, stiffness: 340 }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-3xl glass-strong rounded-3xl overflow-hidden border border-white/15 shadow-2xl shadow-black/60"
      >
        {/* Gold top bar */}
        <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-amber-400/70 to-transparent" />

        <div className="p-3 sm:p-4">
          <img
            src={url ?? ""}
            alt={label}
            className="w-full rounded-2xl object-cover max-h-[65vh]"
          />
        </div>

        {/* Label bar */}
        <div className="px-6 pb-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-amber-400/70 tracking-[0.2em] uppercase mb-0.5">
              Mata Jeeto Ji Girls College
            </p>
            <p className="text-white font-semibold text-base">{label}</p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full glass flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main Gallery3D Component ─────────────────────────────────────────────────

export default function Gallery3D({ images }: { images: string[] }) {
  const [modal, setModal] = useState<{ url: string; label: string } | null>(null);
  const dragOffset = useRef(0);
  const isDragging = useRef(false);
  const lastPointerX = useRef(0);
  const lastPointerTime = useRef(0);
  const pointerVelocity = useRef(0);
  const canvasRef = useRef<HTMLDivElement>(null);

  const openModal = useCallback((url: string, index: number) => {
    const filename = images[index] ?? "";
    const label = filename
      .replace(/\.[^.]+$/, "")
      .replace(/-/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
    setModal({ url, label });
  }, [images]);

  const closeModal = useCallback(() => setModal(null), []);

  // Pointer events for drag rotation
  const onPointerDown = useCallback((e: React.PointerEvent) => {
    isDragging.current = true;
    lastPointerX.current = e.clientX;
    lastPointerTime.current = performance.now();
    pointerVelocity.current = 0;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging.current) return;
    const now = performance.now();
    const dt = Math.max(now - lastPointerTime.current, 1);
    const dx = e.clientX - lastPointerX.current;
    pointerVelocity.current = dx / dt;
    dragOffset.current -= dx * 0.006;
    lastPointerX.current = e.clientX;
    lastPointerTime.current = now;
  }, []);

  const onPointerUp = useCallback(() => {
    isDragging.current = false;
  }, []);

  // Touch support
  const touchStartX = useRef(0);
  const onTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    isDragging.current = true;
  }, []);
  const onTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging.current) return;
    const dx = e.touches[0].clientX - touchStartX.current;
    dragOffset.current -= dx * 0.006;
    touchStartX.current = e.touches[0].clientX;
  }, []);
  const onTouchEnd = useCallback(() => { isDragging.current = false; }, []);

  const isEmpty = images.length === 0;

  return (
    <div className="relative w-full min-h-screen flex flex-col">
      {/* Header */}
      <div className="pt-28 pb-6 text-center relative z-10 pointer-events-none">
        <span className="inline-block text-amber-400 text-xs font-semibold tracking-[0.25em] uppercase mb-3">
          Photo Gallery
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
          Campus in{" "}
          <span className="text-gradient-gold">3D</span>
        </h1>
        <p className="text-white/40 text-sm">
          {isEmpty
            ? "Add images to public/gallery/ to populate the gallery."
            : "Drag to rotate · Click an image to expand"}
        </p>
      </div>

      {/* 3D Canvas */}
      <div
        ref={canvasRef}
        className="flex-1 relative"
        style={{ minHeight: "calc(100vh - 220px)", touchAction: "none" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {isEmpty ? (
          <div className="flex items-center justify-center h-full min-h-[400px]">
            <div className="glass rounded-2xl p-10 text-center max-w-sm mx-auto">
              <div className="text-5xl mb-4">📷</div>
              <p className="text-white/60 text-sm leading-relaxed">
                Drop your <code className="text-amber-400">.jpg</code>,{" "}
                <code className="text-amber-400">.png</code>, or{" "}
                <code className="text-amber-400">.webp</code> images into{" "}
                <code className="text-amber-400/80">public/gallery/</code> and
                redeploy.
              </p>
            </div>
          </div>
        ) : (
          <Canvas
            camera={{ position: [0, 0.5, 9], fov: 52 }}
            dpr={[1, 1.5]}
            gl={{ antialias: true, alpha: true }}
            style={{ background: "transparent" }}
          >
            <Suspense fallback={null}>
              <CarouselScene
                images={images}
                dragOffset={dragOffset}
                isDragging={isDragging}
                onSelect={openModal}
              />
              <Environment preset="city" />
            </Suspense>
          </Canvas>
        )}

        {/* Drag hint fades out */}
        <DragHint />
      </div>

      {/* Instructions bar */}
      <div className="py-4 text-center pointer-events-none">
        <div className="inline-flex items-center gap-6 glass rounded-full px-6 py-2.5 text-xs text-white/40">
          <span className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
            </svg>
            Drag to rotate
          </span>
          <span className="w-px h-3 bg-white/20" />
          <span className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.069A1 1 0 0121 8.87V15.13a1 1 0 01-1.447.9L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
            </svg>
            Click to expand
          </span>
          <span className="w-px h-3 bg-white/20" />
          <span>{images.length} photos</span>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modal && (
          <GalleryModal
            url={modal.url}
            label={modal.label}
            onClose={closeModal}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Drag hint overlay ────────────────────────────────────────────────────────

function DragHint() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div className="glass rounded-2xl px-6 py-3 flex items-center gap-3 border border-white/10">
            <motion.div
              animate={{ x: [-6, 6, -6] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4" />
              </svg>
            </motion.div>
            <span className="text-white/60 text-sm">Drag to explore</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
