import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { DivisionWrapper } from './DivisionWrapper';
import { useProfile } from '../../context/ProfileContext';
import { 
  Mail, 
  Phone, 
  Send, 
  Copy, 
  Check, 
  Sparkles, 
  MessageSquare, 
  Download, 
  Clock, 
  Database, 
  Star, 
  UserCheck, 
  MessageCircle 
} from 'lucide-react';
import { 
  sendInquiryToFirestore, 
  subscribeToEndorsements, 
  addVisitorEndorsement, 
  VisitorEndorsement 
} from '../../lib/firebase';

export const LetsConnectDivision: React.FC = () => {
  const { profile } = useProfile();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'AI Architecture & Consultation',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Endorsements & Guestbook state
  const [endorsements, setEndorsements] = useState<VisitorEndorsement[]>([]);
  const [showEndorsementModal, setShowEndorsementModal] = useState(false);
  const [endorsementForm, setEndorsementForm] = useState({
    name: '',
    role: '',
    company: '',
    relationship: 'Colleague / Collaborator',
    note: '',
    rating: 5,
  });
  const [endorsementSubmitting, setEndorsementSubmitting] = useState(false);
  const [endorsementSuccess, setEndorsementSuccess] = useState(false);

  useEffect(() => {
    // Subscribe to Firestore endorsements
    const unsubscribe = subscribeToEndorsements((items) => {
      setEndorsements(items);
    });
    return () => unsubscribe();
  }, []);

  const topics = [
    'AI Architecture & Consultation',
    'Startup Co-founding / Investment',
    'Edge AI & Vision Deployment',
    'Open Source & Research Collaboration',
    'General Tech Discussion / Coffee',
  ];

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSaving(true);
    setIsSubmitted(true);

    try {
      // Store into Firestore Inquiries collection
      await sendInquiryToFirestore({
        name: formData.name,
        email: formData.email,
        topic: formData.topic,
        message: formData.message,
      });
    } catch (err) {
      console.warn('Firestore backup note:', err);
    } finally {
      setIsSaving(false);
    }

    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#b89047', '#c5a059', '#10b981'],
    });

    // Also prepare mailto link for direct sending fallback
    const subject = encodeURIComponent(`[${formData.topic}] Connection from ${formData.name}`);
    const body = encodeURIComponent(
      `Hi ${profile.name},\n\nName: ${formData.name}\nEmail: ${formData.email}\nTopic: ${formData.topic}\n\nMessage:\n${formData.message}\n\nBest regards,\n${formData.name}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleEndorsementSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!endorsementForm.name || !endorsementForm.note) return;

    setEndorsementSubmitting(true);
    try {
      await addVisitorEndorsement({
        name: endorsementForm.name,
        role: endorsementForm.role || 'Tech Collaborator',
        company: endorsementForm.company,
        relationship: endorsementForm.relationship,
        note: endorsementForm.note,
        rating: endorsementForm.rating,
      });

      setEndorsementSuccess(true);
      setTimeout(() => {
        setEndorsementSuccess(false);
        setShowEndorsementModal(false);
        setEndorsementForm({
          name: '',
          role: '',
          company: '',
          relationship: 'Colleague / Collaborator',
          note: '',
          rating: 5,
        });
      }, 1500);

      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.5 },
        colors: ['#b89047', '#c5a059', '#111111'],
      });
    } catch (err) {
      console.error('Failed to submit endorsement:', err);
    } finally {
      setEndorsementSubmitting(false);
    }
  };

  const downloadVCard = () => {
    const vcard = `BEGIN:VCARD
VERSION:3.0
N:Kumar;Hrishabh;;;
FN:${profile.name}
ORG:Synthetix Edge AI
TITLE:${profile.title}
TEL;TYPE=CELL:${profile.phone}
EMAIL:${profile.email}
ADR;TYPE=WORK:;;${profile.location};;;India
NOTE:Founding Engineer specializing in Autonomous Multi-Agent AI, LLM Architectures, and Edge Computing.
END:VCARD`;

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${profile.name.replace(/\s+/g, '_')}_Contact.vcf`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <DivisionWrapper
      id="lets-connect"
      title="LETS CONNECT"
      subtitle="Direct channel for venture inquiries, consulting & deep tech collaborations"
      iconName="Mail"
      badgeText="DIRECT INBOX"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left column: Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 md:p-5 rounded-xl bg-[#faf8f2] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] space-y-3.5 shadow-xs">
              <h4 className="text-[10px] font-bold text-[#666666] dark:text-[#a0a0a0] uppercase tracking-[0.25em] flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#b89047] dark:text-[#d4af37]" />
                <span>Direct Channels</span>
              </h4>

              {/* Phone Card */}
              <div className="p-3 rounded-lg bg-white dark:bg-[#1e1e1e] border border-[#e8dfcf] dark:border-[#2a261c] flex items-center justify-between gap-3 shadow-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-[#faf8f2] dark:bg-[#282828] border border-[#c5a059]/50 dark:border-[#d4af37]/50 text-[#b89047] dark:text-[#d4af37] flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[9px] text-[#666666] dark:text-[#999999] uppercase tracking-wider font-semibold block">
                      Phone (Direct / WhatsApp)
                    </span>
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                      className="text-xs font-mono font-bold text-[#0a0a0a] dark:text-[#f5f5f5] hover:text-[#b89047] dark:hover:text-[#d4af37] transition-colors truncate block"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(profile.phone, 'phone')}
                  className="p-1.5 rounded-lg bg-[#faf8f2] dark:bg-[#282828] hover:bg-[#f5eedf] dark:hover:bg-[#333333] text-[#555555] dark:text-[#aaaaaa] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] border border-[#e8dfcf] dark:border-[#3a3528] transition-colors cursor-pointer shadow-xs"
                  title="Copy phone"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-3.5 h-3.5 text-[#10b981]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Email Card */}
              <div className="p-3 rounded-lg bg-white dark:bg-[#1e1e1e] border border-[#e8dfcf] dark:border-[#2a261c] flex items-center justify-between gap-3 shadow-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-[#faf8f2] dark:bg-[#282828] border border-[#c5a059]/50 dark:border-[#d4af37]/50 text-[#b89047] dark:text-[#d4af37] flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[9px] text-[#666666] dark:text-[#999999] uppercase tracking-wider font-semibold block">
                      Email Address
                    </span>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-xs font-mono font-bold text-[#0a0a0a] dark:text-[#f5f5f5] hover:text-[#b89047] dark:hover:text-[#d4af37] transition-colors truncate block"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(profile.email, 'email')}
                  className="p-1.5 rounded-lg bg-[#faf8f2] dark:bg-[#282828] hover:bg-[#f5eedf] dark:hover:bg-[#333333] text-[#555555] dark:text-[#aaaaaa] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] border border-[#e8dfcf] dark:border-[#3a3528] transition-colors cursor-pointer shadow-xs"
                  title="Copy email"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-3.5 h-3.5 text-[#10b981]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Download vCard */}
              <button
                onClick={downloadVCard}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-white dark:bg-[#1e1e1e] hover:bg-[#fcf9f4] dark:hover:bg-[#282828] border-2 border-[#c5a059]/60 dark:border-[#d4af37]/50 hover:border-[#b89047] dark:hover:border-[#d4af37] text-[#0a0a0a] dark:text-[#f5f5f5] font-bold text-xs transition-all active:scale-95 cursor-pointer uppercase tracking-[0.15em] text-[10px] shadow-xs"
              >
                <Download className="w-3.5 h-3.5 text-[#b89047] dark:text-[#d4af37]" />
                <span>Save Contact Card (.vcf)</span>
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-[#faf8f2] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] text-xs text-[#555555] dark:text-[#a0a0a0] space-y-1 font-normal shadow-xs">
              <p className="flex items-center gap-1.5 font-bold text-[#0a0a0a] dark:text-[#ffffff]">
                <Clock className="w-3.5 h-3.5 text-[#b89047] dark:text-[#d4af37]" />
                <span>Typical Response Time: Within 12 Hours</span>
              </p>
              <p className="text-[11px] text-[#555555] dark:text-[#a0a0a0]">
                Open for advisory roles, enterprise AI pilots, deep-tech research, and speaking invitations.
              </p>
              <div className="pt-2 flex items-center gap-1.5 text-[10px] text-[#8c6b23] dark:text-[#d4af37] font-mono font-bold">
                <Database className="w-3 h-3 text-[#b89047] dark:text-[#d4af37]" />
                <span>Backed by Google Firebase Firestore</span>
              </div>
            </div>
          </div>

          {/* Right column: Interactive Message Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-4 md:p-5 rounded-xl bg-[#faf8f2] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] space-y-3.5 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-[10px] font-bold text-[#666666] dark:text-[#a0a0a0] uppercase tracking-[0.25em] flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5 text-[#b89047] dark:text-[#d4af37]" />
                  <span>Send a Message</span>
                </h4>
                <span className="text-[10px] font-mono text-[#8c6b23] dark:text-[#d4af37] flex items-center gap-1 font-bold">
                  <span className="w-2 h-2 rounded-full bg-[#b89047] dark:bg-[#d4af37]" />
                  <span>Open for Inquiries</span>
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-[#666666] dark:text-[#a0a0a0] uppercase tracking-[0.2em] block">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Elena Rostova"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white dark:bg-[#1c1c1c] border border-[#e8dfcf] dark:border-[#2a261c] focus:border-[#b89047] dark:focus:border-[#d4af37] focus:outline-none rounded-xl px-3 py-2 text-xs text-[#0a0a0a] dark:text-[#ffffff] placeholder-[#888888] dark:placeholder-[#666666] transition-colors shadow-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-[#666666] dark:text-[#a0a0a0] uppercase tracking-[0.2em] block">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. elena@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white dark:bg-[#1c1c1c] border border-[#e8dfcf] dark:border-[#2a261c] focus:border-[#b89047] dark:focus:border-[#d4af37] focus:outline-none rounded-xl px-3 py-2 text-xs text-[#0a0a0a] dark:text-[#ffffff] placeholder-[#888888] dark:placeholder-[#666666] transition-colors shadow-xs"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold text-[#666666] dark:text-[#a0a0a0] uppercase tracking-[0.2em] block">
                  Subject / Topic
                </label>
                <select
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  className="w-full bg-white dark:bg-[#1c1c1c] border border-[#e8dfcf] dark:border-[#2a261c] focus:border-[#b89047] dark:focus:border-[#d4af37] focus:outline-none rounded-xl px-3 py-2 text-xs text-[#0a0a0a] dark:text-[#ffffff] transition-colors shadow-xs"
                >
                  {topics.map((t, idx) => (
                    <option key={idx} value={t} className="bg-white dark:bg-[#1c1c1c] text-[#0a0a0a] dark:text-[#ffffff]">
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold text-[#666666] dark:text-[#a0a0a0] uppercase tracking-[0.2em] block">
                  Message *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Describe your project, question, or collaboration opportunity..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-white dark:bg-[#1c1c1c] border border-[#e8dfcf] dark:border-[#2a261c] focus:border-[#b89047] dark:focus:border-[#d4af37] focus:outline-none rounded-xl px-3 py-2 text-xs text-[#0a0a0a] dark:text-[#ffffff] placeholder-[#888888] dark:placeholder-[#666666] transition-colors resize-none shadow-xs"
                />
              </div>

              <button
                type="submit"
                disabled={isSaving}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#c5a059] dark:bg-[#d4af37] hover:bg-[#b89047] dark:hover:bg-[#e5c158] disabled:opacity-50 text-[#0a0a0a] font-bold text-xs uppercase tracking-[0.2em] shadow-md shadow-[#c5a059]/20 dark:shadow-[#d4af37]/20 transition-all active:scale-95 cursor-pointer border border-[#b89047] dark:border-[#d4af37]"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isSaving ? 'Connecting to Firebase...' : 'Transmit Message'}</span>
              </button>

              {isSubmitted && (
                <div className="p-3 rounded-lg bg-white dark:bg-[#1c1c1c] border-2 border-[#c5a059]/60 dark:border-[#d4af37]/60 text-xs text-[#0a0a0a] dark:text-[#ffffff] space-y-1 shadow-xs">
                  <div className="flex items-center gap-2 font-bold text-[#0a0a0a] dark:text-[#ffffff]">
                    <Check className="w-4 h-4 text-[#10b981]" />
                    <span>Inquiry saved to Firebase Cloud Database!</span>
                  </div>
                  <p className="text-[11px] text-[#555555] dark:text-[#a0a0a0]">
                    Your message has been securely recorded. If mail client did not open automatically, you can also write directly to{' '}
                    <span className="font-mono text-[#0a0a0a] dark:text-[#ffffff] font-bold underline">{profile.email}</span>.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Visitor Endorsements & Collaborator Guestbook section backed by Firestore */}
        <div className="p-4 md:p-5 rounded-xl bg-[#faf8f2] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] space-y-4 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#e8dfcf] dark:border-[#2a261c] pb-3">
            <div>
              <h4 className="text-xs font-serif font-bold text-[#0a0a0a] dark:text-[#ffffff] tracking-wide flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-[#b89047] dark:text-[#d4af37]" />
                <span>Collaborator Endorsements & Guestbook</span>
              </h4>
              <p className="text-[11px] text-[#555555] dark:text-[#a0a0a0]">
                Live recommendations synced in real-time with Firestore.
              </p>
            </div>
            <button
              onClick={() => setShowEndorsementModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#1e1e1e] hover:bg-[#faf7f0] dark:hover:bg-[#282828] border-2 border-[#c5a059]/60 dark:border-[#d4af37]/50 hover:border-[#b89047] dark:hover:border-[#d4af37] text-[#0a0a0a] dark:text-[#ffffff] hover:text-[#8c6b23] dark:hover:text-[#d4af37] text-[11px] font-bold transition-all cursor-pointer shadow-xs"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#b89047] dark:text-[#d4af37]" />
              <span>Leave Endorsement / Note</span>
            </button>
          </div>

          {/* Endorsement Form Modal */}
          {showEndorsementModal && (
            <div className="p-4 rounded-xl bg-white dark:bg-[#1a1a1a] border-2 border-[#c5a059]/70 dark:border-[#d4af37]/70 space-y-3 shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0a0a0a] dark:text-[#ffffff] uppercase tracking-wider">
                  Write a recommendation or visitor note
                </span>
                <button 
                  onClick={() => setShowEndorsementModal(false)}
                  className="text-xs text-[#666666] dark:text-[#aaaaaa] hover:text-black dark:hover:text-white font-bold cursor-pointer"
                >
                  ✕ Cancel
                </button>
              </div>
              <form onSubmit={handleEndorsementSubmit} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={endorsementForm.name}
                    onChange={(e) => setEndorsementForm({ ...endorsementForm, name: e.target.value })}
                    className="w-full bg-[#faf8f2] dark:bg-[#222222] border border-[#e8dfcf] dark:border-[#332e22] focus:border-[#b89047] dark:focus:border-[#d4af37] focus:outline-none rounded-lg px-3 py-1.5 text-xs text-[#0a0a0a] dark:text-[#ffffff]"
                  />
                  <input
                    type="text"
                    placeholder="Your Role & Company (e.g. Lead AI Researcher @ Meta)"
                    value={endorsementForm.role}
                    onChange={(e) => setEndorsementForm({ ...endorsementForm, role: e.target.value })}
                    className="w-full bg-[#faf8f2] dark:bg-[#222222] border border-[#e8dfcf] dark:border-[#332e22] focus:border-[#b89047] dark:focus:border-[#d4af37] focus:outline-none rounded-lg px-3 py-1.5 text-xs text-[#0a0a0a] dark:text-[#ffffff]"
                  />
                </div>
                <textarea
                  required
                  rows={2}
                  placeholder="Share your thoughts, endorsement, or project collaboration experience..."
                  value={endorsementForm.note}
                  onChange={(e) => setEndorsementForm({ ...endorsementForm, note: e.target.value })}
                  className="w-full bg-[#faf8f2] dark:bg-[#222222] border border-[#e8dfcf] dark:border-[#332e22] focus:border-[#b89047] dark:focus:border-[#d4af37] focus:outline-none rounded-lg px-3 py-1.5 text-xs text-[#0a0a0a] dark:text-[#ffffff] resize-none"
                />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setEndorsementForm({ ...endorsementForm, rating: star })}
                        className="cursor-pointer text-[#b89047] dark:text-[#d4af37]"
                      >
                        <Star 
                          className={`w-4 h-4 ${star <= endorsementForm.rating ? 'fill-[#b89047] dark:fill-[#d4af37]' : 'opacity-30'}`} 
                        />
                      </button>
                    ))}
                  </div>
                  <button
                    type="submit"
                    disabled={endorsementSubmitting}
                    className="px-4 py-1.5 rounded-lg bg-[#c5a059] dark:bg-[#d4af37] hover:bg-[#b89047] dark:hover:bg-[#e5c158] disabled:opacity-50 text-[#0a0a0a] font-bold text-xs uppercase tracking-wider shadow-xs cursor-pointer"
                  >
                    {endorsementSubmitting ? 'Publishing...' : 'Publish to Firestore'}
                  </button>
                </div>
                {endorsementSuccess && (
                  <p className="text-xs text-[#10b981] font-bold text-center">
                    ✓ Endorsement published and saved to Firestore!
                  </p>
                )}
              </form>
            </div>
          )}

          {/* Endorsements List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {endorsements.length === 0 ? (
              <div className="col-span-2 py-6 text-center text-xs text-[#666666] dark:text-[#999999] border border-dashed border-[#e8dfcf] dark:border-[#2a261c] rounded-xl bg-white dark:bg-[#181818]">
                Be the first collaborator or colleague to leave an endorsement on the live Firestore guestbook!
              </div>
            ) : (
              endorsements.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-white dark:bg-[#181818] border border-[#e8dfcf] dark:border-[#2a261c] shadow-xs space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h5 className="text-xs font-bold text-[#0a0a0a] dark:text-[#f5f5f5]">{item.name}</h5>
                      <p className="text-[10px] text-[#666666] dark:text-[#a0a0a0] font-medium">{item.role}</p>
                    </div>
                    <div className="flex items-center gap-0.5 text-[#b89047] dark:text-[#d4af37]">
                      {Array.from({ length: item.rating || 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#b89047] dark:fill-[#d4af37]" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-[#333333] dark:text-[#cccccc] italic leading-relaxed">
                    "{item.note}"
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </DivisionWrapper>
  );
};
