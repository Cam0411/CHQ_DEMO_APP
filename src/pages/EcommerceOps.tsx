import React from 'react';
import ProductArtistic from '../components/ProductArtistic';
import Contact from '../components/Contact';

const EcommerceOps = () => {
  return (
    <div className="pt-32">
      <ProductArtistic 
        title="VẬN HÀNH"
        subtitle="ECOMMERCE"
        description="Ecom onboard & setup chuyên nghiệp cho doanh nghiệp vừa và nhỏ. CHQ agency giúp bạn quản trị Fanpage, SEO và Booking KOLs để tạo dòng tiền ổn định và bền vững."
        image="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2000"
        number="04"
        tags={['Ecom Setup', 'KOL Booking', 'Fanpage Management']}
      />
      <Contact />
    </div>
  );
};

export default EcommerceOps;
