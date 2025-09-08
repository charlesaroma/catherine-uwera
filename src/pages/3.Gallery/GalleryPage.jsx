import React, { useState } from "react";
import { galleryImages } from "../../data/galleryImages.js";
import GalleryHeroSection from "../../components/3.GalleryComponents/1.GalleryHeroSection.jsx";
import GalleryFilter from "../../components/3.GalleryComponents/2.GalleryFilter.jsx";
import GalleryGrid from "../../components/3.GalleryComponents/3.GalleryGrid.jsx";
import GalleryModal from "../../components/3.GalleryComponents/4.GalleryModal.jsx";

function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = ["all", "headshots", "performance", "behind-scenes"];

  const filteredImages = selectedCategory === "all" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      <GalleryHeroSection />
      <GalleryFilter 
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />
      <GalleryGrid 
        images={filteredImages}
        onImageClick={setSelectedImage}
      />
      <GalleryModal 
        selectedImage={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </div>
  );
}

export default GalleryPage;
