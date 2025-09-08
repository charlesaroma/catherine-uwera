import React from 'react';
import { motion } from 'framer-motion';
import { Icon } from '@iconify/react';

const GalleryModal = ({ selectedImage, onClose }) => {
  if (!selectedImage) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.8 }}
        className="relative max-w-4xl max-h-full"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={selectedImage.url}
          alt={selectedImage.alt}
          className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
        />
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors duration-300"
        >
          <Icon icon="lucide:x" className="w-6 h-6" />
        </button>
        <div className="absolute bottom-4 left-4 bg-black/70 text-white p-3 rounded-lg">
          <p className="font-semibold">{selectedImage.alt}</p>
          <p className="text-sm text-pink-400">
            {selectedImage.category.charAt(0).toUpperCase() + selectedImage.category.slice(1).replace('-', ' ')}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default GalleryModal;
