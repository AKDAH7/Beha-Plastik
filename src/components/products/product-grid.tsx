"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ProductCard } from "./product-card";
import type { Product } from "@/data/products";

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.3 } },
};

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <motion.div
      layout
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {/* popLayout lets filtered-out cards animate away while the rest
          reflow into place instead of jump-cutting. */}
      <AnimatePresence mode="popLayout">
        {products.map((product) => (
          <motion.div
            key={product.id}
            layout
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
