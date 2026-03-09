import React from 'react';
import ProductArtistic from '../components/ProductArtistic';
import ProcessTimeline from '../components/ProcessTimeline';
import Contact from '../components/Contact';

const CreativeWebsite = () => {
  return (
    <div className="pt-32">
      <ProductArtistic 
        title="CREATIVE"
        subtitle="WEBSITE"
        description="Thiết kế UI/UX và dựng Landing Page tối ưu chuyển đổi cho doanh nghiệp vừa và nhỏ. CHQ agency tập trung vào trải nghiệm người dùng và hiệu quả kinh doanh thực tế."
        image="https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=2000"
        number="05"
        tags={['UI/UX Design', 'Landing Page', 'Conversion Optimization']}
      />
      <ProcessTimeline />
      <Contact />
    </div>
  );
};

export default CreativeWebsite;
