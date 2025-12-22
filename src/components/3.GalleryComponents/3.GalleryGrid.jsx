import React from 'react';
import { motion } from 'framer-motion';
import { Icon } from '@iconify/react';

const GalleryGrid = ({ images, onImageClick }) => {
  return (
    <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
      {images.map((image, index) => (
        <motion.div
          key={image.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.05 }}
          className="relative group cursor-pointer break-inside-avoid overflow-hidden rounded-xl"
          onClick={() => onImageClick(image)}
        >
          <img
            src={image.url}
            alt={image.alt || "Gallery image"}
            className="w-full h-auto object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
          />
          {/* Subtle full overlay on hover just to indicate clickability, no text/icons */}
          <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors duration-300" />
        </motion.div>
      ))}
    </div>
  );
};

export default GalleryGrid;
