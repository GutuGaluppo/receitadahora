/* eslint-disable @next/next/no-img-element -- recortes locais já otimizados (scripts/optimize-cutouts.mjs) */
"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { cutoutSrc } from "@/lib/ingredient-images";
import { EASE_OUT, TRAVEL } from "@/lib/motion";
import { dishOf, sceneOf, type Slot } from "@/lib/scene";
import type { Recipe } from "@/types";

/** Identidade de cada objeto: é o que o leva da cena até a linha dele na lista (e de volta). */
export const objectId = (recipeId: string, name: string) => `${recipeId}:${name}`;
const DISH = "dish";

/** Atrasos decrescentes: lê como uma onda, não como um metrônomo. */
const ENTER_DELAY = [0, 0.07, 0.12, 0.16, 0.19, 0.21, 0.22];

/** O cursor desloca a cena de leve; a mola dá peso. Só com mouse e sem movimento reduzido. */
function usePointerDrift(): { mx: MotionValue<number>; my: MotionValue<number> } {
  const reduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 46, damping: 16 });
  const my = useSpring(rawY, { stiffness: 46, damping: 16 });

  useEffect(() => {
    if (reduced || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX / window.innerWidth - 0.5);
      rawY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, rawX, rawY]);

  return { mx, my };
}

/** Espera as fotos (no máximo 700 ms) para a entrada não acontecer com objetos ainda em branco. */
function useImagesReady(srcs: string[], enabled: boolean): boolean {
  const [ready, setReady] = useState(!enabled);
  const key = srcs.join("|");
  useEffect(() => {
    if (!enabled) return;
    let alive = true;
    const done = () => alive && setReady(true);
    const timer = setTimeout(done, 700);
    Promise.allSettled(
      key.split("|").map((src) => {
        const img = new Image();
        img.src = src;
        return img.decode();
      }),
    ).then(done);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
    // Só na montagem: `entering` volta a ser falso no meio da animação e não deve reiniciar a espera.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return ready;
}

function Piece({
  slot,
  order,
  entering,
  ready,
  mx,
  my,
  children,
}: {
  slot: Slot;
  order: number;
  entering: boolean;
  ready: boolean;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  children: React.ReactNode;
}) {
  const x = useTransform(mx, (v) => v * slot.depth * -52);
  const y = useTransform(my, (v) => v * slot.depth * -38);
  // Chega de fora para o lugar e sai pelo mesmo caminho.
  const away = { x: (slot.x - 50) * 2.4, y: (slot.y - 46) * 2.4 };
  const before = { opacity: 0, scale: 0.92, rotate: slot.r * 1.6, ...away };

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${slot.x}%`,
        top: `${slot.y}%`,
        width: `${slot.w}cqmin`,
        height: `${slot.w}cqmin`,
        marginLeft: `${slot.w / -2}cqmin`,
        marginTop: `${slot.w / -2}cqmin`,
        zIndex: slot.z,
        x,
        y,
      }}
    >
      <motion.div
        className="h-full w-full"
        initial={entering ? before : false}
        animate={ready ? { opacity: 1, scale: 1, rotate: 0, x: 0, y: 0 } : before}
        exit={{ opacity: 0, x: away.x * 0.6, y: away.y * 0.6, transition: { duration: 0.24, ease: EASE_OUT } }}
        transition={{ duration: 0.9, ease: EASE_OUT, delay: ENTER_DELAY[Math.min(order, ENTER_DELAY.length - 1)] }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Imagem com identidade compartilhada. `decoding="sync"`: já está em cache e não pode piscar no meio do voo. */
function Traveller({
  id,
  src,
  alt = "",
  rotate = 0,
  className,
  layoutDependency,
}: {
  id: string;
  src: string;
  alt?: string;
  rotate?: number;
  className: string;
  layoutDependency: unknown;
}) {
  return (
    <motion.img
      layoutId={id}
      layoutDependency={layoutDependency}
      transition={TRAVEL}
      src={src}
      alt={alt}
      draggable={false}
      decoding="sync"
      style={{ rotate }}
      className={`cutout ${className}`}
    />
  );
}

/** A cena da sugestão: prato e ingredientes da própria receita. */
export function RecipeScene({ recipe, entering, className }: { recipe: Recipe; entering: boolean; className: string }) {
  const scene = useMemo(() => sceneOf(recipe), [recipe]);
  const { mx, my } = usePointerDrift();
  const ready = useImagesReady([...(scene.dish ? [scene.dish.src] : []), ...scene.items.map((i) => cutoutSrc(i.name))], entering);

  return (
    <div className={`pointer-events-none [container-type:size] ${className}`}>
      {scene.dish && (
        <Piece slot={scene.dishSlot} order={0} entering={entering} ready={ready} mx={mx} my={my}>
          <Traveller
            id={objectId(recipe.id, DISH)}
            src={scene.dish.src}
            alt={recipe.title}
            layoutDependency="scene"
            className={`h-full w-full ${scene.dish.feather ? "feather" : "cutout-lit"}`}
          />
        </Piece>
      )}
      {scene.items.map(({ name, slot }, i) => (
        <Piece key={name} slot={slot} order={scene.dish ? i + 1 : i} entering={entering} ready={ready} mx={mx} my={my}>
          <Traveller
            id={objectId(recipe.id, name)}
            src={cutoutSrc(name)}
            rotate={slot.r}
            layoutDependency="scene"
            className="cutout-lit h-full w-full"
          />
        </Piece>
      ))}
    </div>
  );
}

/** O que fica ao lado do título com a receita aberta: o prato ou, sem foto, o ingrediente central. */
export function RecipeHeroObject({ recipe, className }: { recipe: Recipe; className: string }) {
  const scene = useMemo(() => sceneOf(recipe), [recipe]);
  const name = scene.items[0]?.name;
  if (!scene.dish && !name) return null;
  return (
    <div className={className}>
      <Traveller
        id={objectId(recipe.id, scene.dish ? DISH : name)}
        src={scene.dish?.src ?? cutoutSrc(name)}
        alt={scene.dish ? recipe.title : ""}
        rotate={scene.dish ? 0 : -5}
        layoutDependency="hero"
        className={`h-full w-full ${scene.dish?.feather ? "feather" : "cutout-lit"}`}
      />
    </div>
  );
}

/** Miniatura da lista de ingredientes. Os que estavam na cena chegam voando; os outros só aparecem. */
export function IngredientObject({ recipeId, name, travels, className }: { recipeId: string; name: string; travels: boolean; className: string }) {
  if (travels) {
    return <Traveller id={objectId(recipeId, name)} src={cutoutSrc(name)} layoutDependency="list" className={`relative z-20 ${className}`} />;
  }
  return <img src={cutoutSrc(name)} alt="" draggable={false} decoding="async" className={`cutout arrive ${className}`} />;
}

/** Miniatura da receita (biblioteca). */
export function RecipeThumb({ recipe, className }: { recipe: Recipe; className: string }) {
  const dish = dishOf(recipe);
  const name = dish ? null : sceneOf(recipe).items[0]?.name;
  const src = dish?.src ?? (name ? cutoutSrc(name) : null);
  return (
    <span className={`block shrink-0 overflow-hidden rounded-2xl ${className}`} style={{ background: recipe.palette.backgroundSecondary ?? recipe.palette.background }}>
      {src && <img src={src} alt="" loading="lazy" decoding="async" draggable={false} className={`cutout h-full w-full ${dish?.feather ? "!object-cover" : "p-1.5"}`} />}
    </span>
  );
}
