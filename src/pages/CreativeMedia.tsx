import React from 'react';
import ProductArtistic from '../components/ProductArtistic';
import ServiceCarousel from '../components/ServiceCarousel';
import VideoTestimonials from '../components/VideoTestimonials';
import Contact from '../components/Contact';

const CreativeMedia = () => {
  return (
    <div className="pt-32">
      <ProductArtistic 
        title="CREATIVE"
        subtitle="MEDIA - VIDEO"
        description="Dịch vụ sản xuất hình ảnh và video chuyên nghiệp cho thương hiệu cá nhân và doanh nghiệp. Từ ý tưởng đến sản phẩm hoàn thiện, CHQ agency cam kết chất lượng vượt trội."
        image="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=2000"
        number="01"
        tags={['Personal Branding', 'Creative Concept', 'High-end Video']}
      />
      <ServiceCarousel />
      <VideoTestimonials />
      <Contact />
    </div>
  );
};

export default CreativeMedia;
