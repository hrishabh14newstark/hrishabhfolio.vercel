import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import {
  Phone,
  Mail,
  Copy,
  Check,
  Download,
  MapPin,
  Clock,
  Sparkles,
  ExternalLink,
  Github,
  Linkedin,
  Twitter,
  Bot,
  MessageSquareCode,
  FileText,
  Camera
} from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { DefaultAvatarSvg } from './DefaultAvatarSvg';

interface SidebarProps {
  onOpenResume: () => void;
  onNavigateToConnect: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenResume, onNavigateToConnect }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState<string>('');
  const [avatarSrc, setAvatarSrc] = useState<string>(() => {
    return localStorage.getItem('custom_portfolio_avatar') || '/image.jpg';
  });
  const [imageLoadFailed, setImageLoadFailed] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const handleAvatarUpdate = () => {
      const saved = localStorage.getItem('custom_portfolio_avatar');
      if (saved) {
        setAvatarSrc(saved);
        setImageLoadFailed(false);
      }
    };
    window.addEventListener('avatarUpdated', handleAvatarUpdate);
    return () => window.removeEventListener('avatarUpdated', handleAvatarUpdate);
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          localStorage.setItem('custom_portfolio_avatar', result);
          setAvatarSrc(result);
          setImageLoadFailed(false);
          window.dispatchEvent(new Event('avatarUpdated'));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setCurrentTime(new Intl.DateTimeFormat([], options).format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => {
      setCopiedField(null);
    }, 2000);
  };

  return (
    <aside
      id="portfolio-sidebar"
      aria-label="Profile and contact sidebar"
      className="w-full lg:w-[290px] xl:w-[320px] flex-shrink-0 flex flex-col gap-4 bg-white border border-[#c5a059]/30 rounded-2xl p-5 shadow-xl shadow-[#c5a059]/5 relative overflow-hidden"
    >
      {/* Subtle top champagne gold accent line */}
      <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#c5a059] to-transparent opacity-90" />

      {/* 1. Circular Profile Picture */}
      <div className="flex flex-col items-center pt-2">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileUpload}
          accept="image/*"
          aria-label="Upload profile image"
          className="hidden"
        />

        <div className="relative group">
          {/* Subtle gold glow ring */}
          <div className="absolute -inset-1 rounded-full bg-[#c5a059]/30 blur-md opacity-70 group-hover:opacity-100 transition duration-500" />
          
          {/* Avatar Container */}
          <div 
            onClick={() => fileInputRef.current?.click()}
            title="Click to change profile picture"
            className="relative w-32 h-32 rounded-full bg-[#fdfbf7] border-2 border-[#c5a059] group-hover:border-[#b89047] p-1 flex flex-col items-center justify-center text-center transition-all duration-300 shadow-xl overflow-hidden cursor-pointer"
          >
            {/* User Profile Photo or Default Illustrated Portrait */}
            {!imageLoadFailed && avatarSrc ? (
              <img
                src={avatarSrc}
                alt={PROFILE_DATA.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
                onError={() => {
                  setImageLoadFailed(true);
                }}
              />
            ) : (
              <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center bg-[#f7f5ee]">
                <DefaultAvatarSvg className="w-full h-full object-cover" />
              </div>
            )}

            {/* Hover Camera Overlay for Easy Photo Update */}
            <div className="absolute inset-0 rounded-full bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-1 text-white backdrop-blur-[2px] z-10">
              <Camera className="w-5 h-5 text-[#f5dfb8]" />
              <span className="text-[8px] font-mono uppercase tracking-wider text-white">Change</span>
            </div>
          </div>

          {/* Online active beacon */}
          <div
            title="Available for AI Architecture & Innovation"
            className="absolute bottom-1.5 right-1.5 flex items-center gap-1.5 bg-white border border-[#c5a059] px-2 py-0.5 rounded-full text-[9px] text-[#8c6b23] font-bold shadow-md z-20"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#b89047] animate-ping" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#b89047] -ml-3" />
            <span className="text-[8px] uppercase tracking-[0.2em] font-bold text-[#8c6b23]">Active</span>
          </div>
        </div>
      </div>

      {/* 2. Name Pill (With refined gold outline accent) */}
      <motion.div
        whileHover={{ scale: 1.01 }}
        id="sidebar-name-pill"
        className="w-full bg-[#fdfbf7] border-2 border-[#c5a059]/70 hover:border-[#b89047] rounded-xl py-2.5 px-4 text-center shadow-[0_2px_10px_rgba(197,160,89,0.12)] transition-all"
      >
        <h1 className="text-base font-serif font-bold tracking-wider text-[#0a0a0a] uppercase">
          {PROFILE_DATA.name}
        </h1>
      </motion.div>

      {/* 3. Title / Role Pill */}
      <motion.div
        whileHover={{ scale: 1.01 }}
        id="sidebar-title-pill"
        className="w-full bg-[#f8f6f0] border border-[#e8dfcf] hover:border-[#c5a059]/50 rounded-xl py-2 px-3 text-center transition-all"
      >
        <p className="text-[10px] font-bold tracking-[0.25em] text-[#8c6b23] uppercase">
          {PROFILE_DATA.title}
        </p>
      </motion.div>

      {/* 4. Contact Information Card */}
      <div
        id="sidebar-contact-card"
        className="w-full bg-[#faf8f2] border border-[#e8dfcf] rounded-xl p-3 text-xs text-[#0a0a0a] space-y-2.5 shadow-sm"
      >
        {/* Phone row */}
        <div className="flex items-start justify-between gap-2 group">
          <div className="flex items-start gap-2 min-w-0">
            <Phone className="w-3.5 h-3.5 text-[#b89047] mt-0.5 flex-shrink-0" />
            <div className="min-w-0">
              <span className="block text-[9px] font-bold text-[#666666] uppercase tracking-[0.2em]">
                Phone no:
              </span>
              <a
                href={`tel:${PROFILE_DATA.phone.replace(/\s+/g, '')}`}
                className="font-mono text-[#0a0a0a] hover:text-[#b89047] transition-colors font-bold break-all text-[11px]"
              >
                {PROFILE_DATA.phone}
              </a>
            </div>
          </div>
          <button
            id="copy-phone-btn"
            onClick={() => handleCopy(PROFILE_DATA.phone, 'phone')}
            title="Copy phone number"
            aria-label="Copy phone number"
            className="p-1.5 rounded-lg bg-white hover:bg-[#f5eedf] text-[#555555] hover:text-[#0a0a0a] border border-[#e8dfcf] transition-all flex-shrink-0 cursor-pointer shadow-xs"
          >
            {copiedField === 'phone' ? (
              <Check className="w-3.5 h-3.5 text-[#10b981]" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        <div className="h-px bg-[#e8dfcf]" />

        {/* Email row */}
        <div className="flex items-start justify-between gap-2 group">
          <div className="flex items-start gap-2 min-w-0">
            <Mail className="w-3.5 h-3.5 text-[#b89047] mt-0.5 flex-shrink-0" />
            <div className="min-w-0">
              <span className="block text-[9px] font-bold text-[#666666] uppercase tracking-[0.2em]">
                Email id:
              </span>
              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="font-mono text-[#0a0a0a] hover:text-[#b89047] transition-colors font-bold break-all text-[11px]"
              >
                {PROFILE_DATA.email}
              </a>
            </div>
          </div>
          <button
            id="copy-email-btn"
            onClick={() => handleCopy(PROFILE_DATA.email, 'email')}
            title="Copy email address"
            aria-label="Copy email address"
            className="p-1.5 rounded-lg bg-white hover:bg-[#f5eedf] text-[#555555] hover:text-[#0a0a0a] border border-[#e8dfcf] transition-all flex-shrink-0 cursor-pointer shadow-xs"
          >
            {copiedField === 'email' ? (
              <Check className="w-3.5 h-3.5 text-[#10b981]" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        <div className="h-px bg-[#e8dfcf]" />

        {/* Location & IST Time */}
        <div className="flex items-center justify-between text-[10px] text-[#555555] pt-0.5">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3 h-3 text-[#b89047]" />
            <span className="text-[#333333] font-medium">India</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[#333333]">
            <Clock className="w-3 h-3 text-[#b89047]" />
            <span className="font-semibold">{currentTime || 'IST (UTC+5:30)'}</span>
          </div>
        </div>
      </div>

      {/* 5. Quick Actions */}
      <div className="flex flex-col gap-2 pt-1">
        <button
          id="sidebar-resume-btn"
          onClick={onOpenResume}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#c5a059] hover:bg-[#b89047] text-[#0a0a0a] font-bold text-[10px] uppercase tracking-[0.2em] shadow-md shadow-[#c5a059]/20 transition-all active:scale-95 cursor-pointer border border-[#b89047]"
        >
          <FileText className="w-3.5 h-3.5 text-[#0a0a0a]" />
          <span>View / Download CV</span>
        </button>

        <button
          id="sidebar-talk-btn"
          onClick={onNavigateToConnect}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white hover:bg-[#fbf9f4] border-2 border-[#c5a059]/60 hover:border-[#b89047] text-[#0a0a0a] font-bold text-[10px] uppercase tracking-[0.2em] transition-all active:scale-95 cursor-pointer shadow-xs"
        >
          <MessageSquareCode className="w-3.5 h-3.5 text-[#b89047]" />
          <span>Start Collaboration</span>
        </button>
      </div>

      {/* 6. Social Links Row */}
      <div className="mt-auto pt-2 border-t border-[#e8dfcf] flex items-center justify-around text-[#555555]">
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          title="GitHub"
          className="p-2 rounded-lg hover:bg-[#f5eedf] hover:text-[#0a0a0a] transition-colors"
        >
          <Github className="w-4 h-4 text-[#333333]" />
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          title="LinkedIn"
          className="p-2 rounded-lg hover:bg-[#f5eedf] hover:text-[#0a0a0a] transition-colors"
        >
          <Linkedin className="w-4 h-4 text-[#333333]" />
        </a>
        <a
          href="https://x.com"
          target="_blank"
          rel="noopener noreferrer"
          title="X / Twitter"
          className="p-2 rounded-lg hover:bg-[#f5eedf] hover:text-[#0a0a0a] transition-colors"
        >
          <Twitter className="w-4 h-4 text-[#333333]" />
        </a>
        <a
          href="https://huggingface.co"
          target="_blank"
          rel="noopener noreferrer"
          title="Hugging Face"
          className="p-2 rounded-lg hover:bg-[#f5eedf] hover:text-[#0a0a0a] transition-colors"
        >
          <Bot className="w-4 h-4 text-[#333333]" />
        </a>
      </div>
    </aside>
  );
};
