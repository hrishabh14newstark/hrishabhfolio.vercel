import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Phone,
  Mail,
  Copy,
  Check,
  MapPin,
  Clock,
  Sparkles,
  Github,
  Linkedin,
  Twitter,
  Bot,
  MessageSquareCode,
  FileText
} from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { DefaultAvatarSvg } from './DefaultAvatarSvg';

interface SidebarProps {
  onOpenResume: () => void;
  onNavigateToConnect: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenResume, onNavigateToConnect }) => {
  const { profile, avatarSrc } = useProfile();
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState<string>('');
  const [imageLoadFailed, setImageLoadFailed] = useState<boolean>(false);

  useEffect(() => {
    setImageLoadFailed(false);
  }, [avatarSrc]);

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
      className="w-full lg:w-[290px] xl:w-[320px] flex-shrink-0 flex flex-col gap-3.5 bg-white dark:bg-[#0e0e0e] border border-[#c5a059]/30 dark:border-[#d4af37]/30 rounded-2xl p-4 sm:p-5 shadow-xl shadow-[#c5a059]/5 dark:shadow-[#000000]/60 relative overflow-hidden transition-colors duration-300"
    >
      {/* Subtle top champagne gold accent line */}
      <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#c5a059] dark:via-[#d4af37] to-transparent opacity-90" />

      {/* 1. Circular Profile Picture */}
      <div className="flex flex-col items-center pt-1">
        <div className="relative">
          {/* Subtle gold glow ring */}
          <div className="absolute -inset-1 rounded-full bg-[#c5a059]/30 dark:bg-[#d4af37]/40 blur-md opacity-70" />
          
          {/* Avatar Container */}
          <div className="relative w-32 h-32 rounded-full bg-[#fdfbf7] dark:bg-[#151515] border-2 border-[#c5a059] dark:border-[#d4af37] p-1 flex flex-col items-center justify-center text-center shadow-xl overflow-hidden">
            {/* User Profile Photo or Default Illustrated Portrait */}
            {!imageLoadFailed && avatarSrc ? (
              <img
                src={avatarSrc}
                alt={profile.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-full"
                onError={() => {
                  setImageLoadFailed(true);
                }}
              />
            ) : (
              <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center bg-[#f7f5ee] dark:bg-[#1a1a1a]">
                <DefaultAvatarSvg className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          {/* Online active beacon */}
          <div
            title="Active on AI Innovation"
            className="absolute bottom-1.5 right-1.5 flex items-center gap-1.5 bg-white dark:bg-[#151515] border border-[#c5a059] dark:border-[#d4af37] px-2 py-0.5 rounded-full text-[9px] text-[#8c6b23] dark:text-[#e5c158] font-bold shadow-md z-20"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#b89047] dark:bg-[#d4af37] animate-ping" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#b89047] dark:bg-[#d4af37] -ml-3" />
            <span className="text-[8px] uppercase tracking-[0.2em] font-bold text-[#8c6b23] dark:text-[#e5c158]">Active</span>
          </div>
        </div>
      </div>

      {/* 2. Name Pill */}
      <div
        id="sidebar-name-pill"
        className="w-full bg-[#fdfbf7] dark:bg-[#141414] border-2 border-[#c5a059]/70 dark:border-[#d4af37]/70 rounded-xl py-2.5 px-4 text-center shadow-[0_2px_10px_rgba(197,160,89,0.12)] dark:shadow-[0_2px_12px_rgba(212,175,55,0.18)]"
      >
        <h1 className="text-base font-serif font-bold tracking-wider text-[#0a0a0a] dark:text-[#ffffff] uppercase">
          {profile.name}
        </h1>
      </div>

      {/* 3. Title / Role Pill */}
      <div
        id="sidebar-title-pill"
        className="w-full bg-[#f8f6f0] dark:bg-[#181818] border border-[#e8dfcf] dark:border-[#2a261c] rounded-xl py-2 px-3 text-center"
      >
        <p className="text-[10px] font-bold tracking-[0.25em] text-[#8c6b23] dark:text-[#d4af37] uppercase">
          {profile.title}
        </p>
      </div>

      {/* 4. Contact Information Card */}
      <div
        id="sidebar-contact-card"
        className="w-full bg-[#faf8f2] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] rounded-xl p-3 text-xs text-[#0a0a0a] dark:text-[#f5f5f5] space-y-2.5 shadow-xs"
      >
        {/* Phone row */}
        <div className="flex items-start justify-between gap-2 group">
          <div className="flex items-start gap-2 min-w-0">
            <Phone className="w-3.5 h-3.5 text-[#b89047] dark:text-[#d4af37] mt-0.5 flex-shrink-0" />
            <div className="min-w-0">
              <span className="block text-[9px] font-bold text-[#666666] dark:text-[#999999] uppercase tracking-[0.2em]">
                Phone no:
              </span>
              <a
                href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                className="font-mono text-[#0a0a0a] dark:text-[#f5f5f5] hover:text-[#b89047] dark:hover:text-[#d4af37] transition-colors font-bold break-all text-[11px]"
              >
                {profile.phone}
              </a>
            </div>
          </div>
          <button
            id="copy-phone-btn"
            onClick={() => handleCopy(profile.phone, 'phone')}
            title="Copy phone number"
            aria-label="Copy phone number"
            className="p-1.5 rounded-lg bg-white dark:bg-[#1e1e1e] hover:bg-[#f5eedf] dark:hover:bg-[#282828] text-[#555555] dark:text-[#aaaaaa] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] border border-[#e8dfcf] dark:border-[#332e22] transition-all flex-shrink-0 cursor-pointer shadow-xs"
          >
            {copiedField === 'phone' ? (
              <Check className="w-3.5 h-3.5 text-[#10b981]" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        <div className="h-px bg-[#e8dfcf] dark:bg-[#2a261c]" />

        {/* Email row */}
        <div className="flex items-start justify-between gap-2 group">
          <div className="flex items-start gap-2 min-w-0">
            <Mail className="w-3.5 h-3.5 text-[#b89047] dark:text-[#d4af37] mt-0.5 flex-shrink-0" />
            <div className="min-w-0">
              <span className="block text-[9px] font-bold text-[#666666] dark:text-[#999999] uppercase tracking-[0.2em]">
                Email id:
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="font-mono text-[#0a0a0a] dark:text-[#f5f5f5] hover:text-[#b89047] dark:hover:text-[#d4af37] transition-colors font-bold break-all text-[11px]"
              >
                {profile.email}
              </a>
            </div>
          </div>
          <button
            id="copy-email-btn"
            onClick={() => handleCopy(profile.email, 'email')}
            title="Copy email address"
            aria-label="Copy email address"
            className="p-1.5 rounded-lg bg-white dark:bg-[#1e1e1e] hover:bg-[#f5eedf] dark:hover:bg-[#282828] text-[#555555] dark:text-[#aaaaaa] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] border border-[#e8dfcf] dark:border-[#332e22] transition-all flex-shrink-0 cursor-pointer shadow-xs"
          >
            {copiedField === 'email' ? (
              <Check className="w-3.5 h-3.5 text-[#10b981]" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        <div className="h-px bg-[#e8dfcf] dark:bg-[#2a261c]" />

        {/* Location & IST Time */}
        <div className="flex items-center justify-between text-[10px] text-[#555555] dark:text-[#a0a0a0] pt-0.5">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3 h-3 text-[#b89047] dark:text-[#d4af37]" />
            <span className="text-[#333333] dark:text-[#d4d4d4] font-medium">{profile.location || 'India'}</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[#333333] dark:text-[#d4d4d4]">
            <Clock className="w-3 h-3 text-[#b89047] dark:text-[#d4af37]" />
            <span className="font-semibold">{currentTime || 'IST (UTC+5:30)'}</span>
          </div>
        </div>
      </div>

      {/* 5. Quick Actions */}
      <div className="flex flex-col gap-2 pt-0.5">
        <button
          id="sidebar-resume-btn"
          onClick={onOpenResume}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#c5a059] dark:bg-[#d4af37] hover:bg-[#b89047] dark:hover:bg-[#e5c158] text-[#0a0a0a] dark:text-[#0a0a0a] font-bold text-[10px] uppercase tracking-[0.2em] shadow-md shadow-[#c5a059]/20 dark:shadow-[#d4af37]/20 transition-all active:scale-95 cursor-pointer border border-[#b89047] dark:border-[#d4af37]"
        >
          <FileText className="w-3.5 h-3.5 text-[#0a0a0a]" />
          <span>View / Download CV</span>
        </button>

        <button
          id="sidebar-talk-btn"
          onClick={onNavigateToConnect}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white dark:bg-[#161616] hover:bg-[#fbf9f4] dark:hover:bg-[#202020] border-2 border-[#c5a059]/60 dark:border-[#d4af37]/50 hover:border-[#b89047] dark:hover:border-[#d4af37] text-[#0a0a0a] dark:text-[#ffffff] font-bold text-[10px] uppercase tracking-[0.2em] transition-all active:scale-95 cursor-pointer shadow-xs"
        >
          <MessageSquareCode className="w-3.5 h-3.5 text-[#b89047] dark:text-[#d4af37]" />
          <span>Start Collaboration</span>
        </button>
      </div>

      {/* 6. Social Links Row */}
      <div className="mt-auto pt-2 border-t border-[#e8dfcf] dark:border-[#2a261c] flex items-center justify-around text-[#555555] dark:text-[#a0a0a0]">
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          title="GitHub"
          className="p-2 rounded-lg hover:bg-[#f5eedf] dark:hover:bg-[#222222] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] transition-colors"
        >
          <Github className="w-4 h-4 text-[#333333] dark:text-[#cccccc]" />
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          title="LinkedIn"
          className="p-2 rounded-lg hover:bg-[#f5eedf] dark:hover:bg-[#222222] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] transition-colors"
        >
          <Linkedin className="w-4 h-4 text-[#333333] dark:text-[#cccccc]" />
        </a>
        <a
          href="https://x.com"
          target="_blank"
          rel="noopener noreferrer"
          title="X / Twitter"
          className="p-2 rounded-lg hover:bg-[#f5eedf] dark:hover:bg-[#222222] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] transition-colors"
        >
          <Twitter className="w-4 h-4 text-[#333333] dark:text-[#cccccc]" />
        </a>
        <a
          href="https://huggingface.co"
          target="_blank"
          rel="noopener noreferrer"
          title="Hugging Face"
          className="p-2 rounded-lg hover:bg-[#f5eedf] dark:hover:bg-[#222222] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] transition-colors"
        >
          <Bot className="w-4 h-4 text-[#333333] dark:text-[#cccccc]" />
        </a>
      </div>
    </aside>
  );
};
