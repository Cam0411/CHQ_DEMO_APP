import React from 'react';
import ProductArtistic from '../components/ProductArtistic';
import { BarChart3 } from 'lucide-react';
import { motion } from 'motion/react';

const ProductAdsDetail = () => (
  <section className="min-h-screen py-32 px-8 grid-lines">
    <div className="max-w-7xl mx-auto">
      <div className="mb-24">
        <span className="font-mono text-slate-400 text-[10px] mb-4 block">PRODUCT_02</span>
        <h2 className="text-huge md:text-massive font-display uppercase leading-none skew-text mb-12 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]">
          ADS <br /> <span className="text-outline-blue">PERFORMANCE</span>
        </h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-24 items-center">
        <div className="space-y-12">
          <div className="p-8 md:p-12 glass-card border border-slate-500/10 rounded-2xl">
            <h4 className="text-xl md:text-2xl font-display uppercase mb-4 text-white">Nhắm mục tiêu chính xác</h4>
            <p className="text-slate-100/60 font-light leading-relaxed text-[10px] md:text-xs">Sử dụng mô hình đối tượng tiên tiến để đảm bảo quảng cáo tiếp cận đúng người, đúng thời điểm. Tối ưu hóa ngân sách, tập trung vào kết quả thực tế.</p>
          </div>
          <div className="p-8 md:p-12 glass-card border border-slate-500/10 rounded-2xl">
            <h4 className="text-xl md:text-2xl font-display uppercase mb-4 text-white">Tối ưu hóa sáng tạo</h4>
            <p className="text-slate-100/60 font-light leading-relaxed text-[10px] md:text-xs">Liên tục thử nghiệm A/B các tài sản sáng tạo để tìm ra tổ hợp chuyển đổi cao nhất cho thương hiệu của bạn.</p>
          </div>
        </div>
        <div className="aspect-square bg-zinc-900 rounded-full border border-slate-500/10 flex items-center justify-center relative">
           <div className="absolute inset-0 bg-slate-400/5 rounded-full blur-3xl" />
           <BarChart3 size={150} className="text-slate-400 opacity-10" />
           <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <span className="text-6xl md:text-8xl font-display uppercase text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">92%</span>
                <p className="text-[8px] md:text-[10px] uppercase tracking-[0.4em] opacity-40 text-slate-400">Avg. ROI Increase</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  </section>
);

const AdsPerformance = () => {
  return (
    <div className="pt-32">
      <ProductArtistic 
        title="ADS"
        subtitle="PERFORMANCE"
        description="Chiến dịch quảng cáo đa nền tảng (Google, Meta, TikTok). Cam kết KPI dựa trên doanh thu thực tế và chi phí tối ưu cho doanh nghiệp."
        image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2000"
        number="02"
        tags={['Multi-platform', 'Digital Strategy', 'Revenue Growth']}
      />
      
      <ProductAdsDetail />

      <section className="py-32 px-8 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-display uppercase mb-16 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]">Chỉ số hiệu quả</h3>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { label: "ROAS Trung bình", value: "4.8x" },
              { label: "Tỷ lệ tăng trưởng", value: "+120%" },
              { label: "Ngân sách quản lý", value: "$2M+" },
              { label: "Lượt chuyển đổi", value: "50k+" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-8 md:p-12 border border-slate-500/10 rounded-2xl bg-black/40 backdrop-blur-sm"
              >
                <p className="text-3xl md:text-4xl font-display text-slate-400 mb-4 drop-shadow-[0_0_10px_rgba(148,163,184,0.5)]">{stat.value}</p>
                <p className="text-[8px] md:text-[10px] uppercase tracking-widest opacity-40 text-slate-100/50">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdsPerformance;
