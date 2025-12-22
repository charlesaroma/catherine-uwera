import React, { useState } from "react";
import { motion } from 'framer-motion';
import { galleryImages } from "../../data/galleryImages.js";
import GalleryGrid from "./3.GalleryGrid.jsx";
import GalleryModal from "./4.GalleryModal.jsx";

const GallerySection = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    // Limit to a nice number of images if there are too many, or show all. 
    // Showing all for now as it's a "visual journey".
    const displayImages = galleryImages;

    return (
        <section id="gallery" className="min-h-screen flex items-center justify-center pt-16 px-6">
            <div className="max-w-4xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="space-y-12"
                >
                    <div className="text-center space-y-4">
                        <h2 className="text-[1.9375rem] md:text-[2.4375rem] font-serif font-bold text-white tracking-[-0.015em]">
                            Gallery
                        </h2>
                        {/* Optional: Removed the subtitle for a cleaner look if desired, but keeping minimal context is often good. I'll keep it minimal. */}
                        <p className="text-base text-[#A0A0A0] leading-[1.5] max-w-2xl mx-auto">
                            Snapshots from my professional journey.
                        </p>
                    </div>

                    <GalleryGrid
                        images={displayImages}
                        onImageClick={setSelectedImage}
                    />

                    <GalleryModal
                        selectedImage={selectedImage}
                        onClose={() => setSelectedImage(null)}
                    />
                </motion.div>
            </div>
        </section>
    );
};

export default GallerySection;
