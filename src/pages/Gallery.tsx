import React, { useState } from "react";

// Add your 20 image paths here
const images = [
  "https://placehold.co/600x400?text=Gallery+1", "https://placehold.co/600x400?text=Gallery+2", "https://placehold.co/600x400?text=Gallery+3",
  "https://placehold.co/600x400?text=Gallery+4", "https://placehold.co/600x400?text=Gallery+5", "https://placehold.co/600x400?text=Gallery+6",
  "https://placehold.co/600x400?text=Gallery+7", "https://placehold.co/600x400?text=Gallery+8", "https://placehold.co/600x400?text=Gallery+9",
  "https://placehold.co/600x400?text=Gallery+10", "https://placehold.co/600x400?text=Gallery+11", "https://placehold.co/600x400?text=Gallery+12"
];

const IMAGES_PER_SLIDE = 6; // 2 rows x 3 columns

const Gallery: React.FC = () => {
  const [slide, setSlide] = useState(0);
  const totalSlides = Math.ceil(images.length / IMAGES_PER_SLIDE);

  const [previewIdx, setPreviewIdx] = useState<number | null>(null);

  const handlePrev = () => setSlide((prev) => Math.max(prev - 1, 0));
  const handleNext = () => setSlide((prev) => Math.min(prev + 1, totalSlides - 1));

  const startIdx = slide * IMAGES_PER_SLIDE;
  const currentImages = images.slice(startIdx, startIdx + IMAGES_PER_SLIDE);

  // Preview navigation
  const handlePreviewPrev = () => {
    if (previewIdx !== null) setPreviewIdx((prev) => (prev! > 0 ? prev! - 1 : prev));
  };
  const handlePreviewNext = () => {
    if (previewIdx !== null) setPreviewIdx((prev) => (prev! < images.length - 1 ? prev! + 1 : prev));
  };
  const handlePreviewClose = () => setPreviewIdx(null);

  return (
    <section className="min-h-screen bg-gray-50 flex flex-col justify-center">
      <div className="w-full h-full px-0 sm:px-6 lg:px-8 flex flex-col justify-center">
        <h2 className="text-4xl font-bold text-center text-blue-900 mb-12 mt-8">Gallery</h2>
        <div className="flex items-center justify-center mb-6 w-full h-full">
          <button
            onClick={handlePrev}
            disabled={slide === 0}
            className="p-4 rounded-full bg-blue-100 hover:bg-blue-300 text-blue-900 mr-4 disabled:opacity-50"
            aria-label="Previous"
          >
            &#8592;
          </button>
          <div className="w-full h-full flex-1 flex items-center justify-center">
            <div className="grid grid-cols-3 grid-rows-2 gap-8 w-full h-[60vh]">
              {currentImages.map((src, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow overflow-hidden w-full h-full flex items-center justify-center cursor-pointer"
                  onClick={() => setPreviewIdx(startIdx + idx)}
                >
                  <img
                    src={src}
                    alt={`Gallery image ${startIdx + idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={handleNext}
            disabled={slide === totalSlides - 1}
            className="p-4 rounded-full bg-blue-100 hover:bg-blue-300 text-blue-900 ml-4 disabled:opacity-50"
            aria-label="Next"
          >
            &#8594;
          </button>
        </div>
        <div className="text-center text-sm text-gray-500 mb-8">
          Slide {slide + 1} of {totalSlides}
        </div>
      </div>

      {/* Quick Preview Modal */}
      {previewIdx !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
          <div className="relative bg-white rounded-lg shadow-lg max-w-3xl w-full flex flex-col items-center">
            <button
              onClick={handlePreviewClose}
              className="absolute top-2 right-2 text-gray-700 hover:text-red-600 text-2xl font-bold"
              aria-label="Close"
            >
              &times;
            </button>
            <div className="flex items-center justify-center w-full h-[60vh]">
              <button
                onClick={handlePreviewPrev}
                disabled={previewIdx === 0}
                className="p-2 rounded-full bg-blue-100 hover:bg-blue-300 text-blue-900 mr-4 disabled:opacity-50"
                aria-label="Previous Image"
              >
                &#8592;
              </button>
              <img
                src={images[previewIdx]}
                alt={`Preview image ${previewIdx + 1}`}
                className="max-h-[55vh] max-w-[70vw] object-contain rounded"
              />
              <button
                onClick={handlePreviewNext}
                disabled={previewIdx === images.length - 1}
                className="p-2 rounded-full bg-blue-100 hover:bg-blue-300 text-blue-900 ml-4 disabled:opacity-50"
                aria-label="Next Image"
              >
                &#8594;
              </button>
            </div>
            <div className="text-center text-sm text-gray-500 mb-4">
              Image {previewIdx + 1} of {images.length}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;