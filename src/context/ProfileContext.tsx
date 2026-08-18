import React, { createContext, useContext, useState, useEffect } from 'react';
import { PROFILE_DATA } from '../data/portfolioData';
import { ProfileInfo } from '../types';
import { 
  subscribeToProfile, 
  saveProfileToFirestore, 
  removeProfileAvatarFromFirestore, 
  compressProfileImage,
  PersistentProfile
} from '../lib/firebase';

interface ProfileContextType {
  profile: ProfileInfo;
  avatarSrc: string;
  isCustomAvatar: boolean;
  isSaving: boolean;
  lastSavedAt: Date | null;
  updateProfile: (updatedData: Partial<ProfileInfo>) => Promise<void>;
  updateAvatarFile: (fileOrDataUrl: File | string) => Promise<void>;
  removeAvatar: () => Promise<void>;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export const ProfileProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Bootstrap initial state from localStorage if available, else default PROFILE_DATA
  const [profile, setProfile] = useState<ProfileInfo>(() => {
    const cachedName = localStorage.getItem('custom_portfolio_name');
    const cachedTitle = localStorage.getItem('custom_portfolio_title');
    const cachedPhone = localStorage.getItem('custom_portfolio_phone');
    const cachedEmail = localStorage.getItem('custom_portfolio_email');
    const cachedLocation = localStorage.getItem('custom_portfolio_location');

    return {
      ...PROFILE_DATA,
      name: cachedName || PROFILE_DATA.name,
      title: cachedTitle || PROFILE_DATA.title,
      phone: cachedPhone || PROFILE_DATA.phone,
      email: cachedEmail || PROFILE_DATA.email,
      location: cachedLocation || PROFILE_DATA.location,
    };
  });

  const [avatarSrc, setAvatarSrc] = useState<string>(() => {
    return localStorage.getItem('custom_portfolio_avatar') || PROFILE_DATA.avatar || '/image.jpg';
  });

  const [isCustomAvatar, setIsCustomAvatar] = useState<boolean>(() => {
    return !!localStorage.getItem('custom_portfolio_avatar');
  });

  const [isSaving, setIsSaving] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(null);

  useEffect(() => {
    // Real-time synchronization with Firestore
    const unsubscribe = subscribeToProfile((cloudProfile) => {
      if (cloudProfile) {
        if (cloudProfile.avatarUrl) {
          setAvatarSrc(cloudProfile.avatarUrl);
          setIsCustomAvatar(true);
          localStorage.setItem('custom_portfolio_avatar', cloudProfile.avatarUrl);
        } else if (cloudProfile.avatarUrl === null || cloudProfile.avatarUrl === undefined) {
          // If explicitly removed in cloud
          if (!localStorage.getItem('custom_portfolio_avatar')) {
            setAvatarSrc(PROFILE_DATA.avatar || '/image.jpg');
            setIsCustomAvatar(false);
          }
        }

        setProfile((prev) => ({
          ...prev,
          name: cloudProfile.name || prev.name,
          title: cloudProfile.title || prev.title,
          phone: cloudProfile.phone || prev.phone,
          email: cloudProfile.email || prev.email,
          location: cloudProfile.location || prev.location,
          bio: cloudProfile.bio || prev.bio,
          summary: cloudProfile.summary || prev.summary,
        }));

        if (cloudProfile.updatedAt) {
          const date = typeof cloudProfile.updatedAt.toDate === 'function' 
            ? cloudProfile.updatedAt.toDate() 
            : new Date(cloudProfile.updatedAt);
          setLastSavedAt(date);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  const updateAvatarFile = async (fileOrDataUrl: File | string) => {
    setIsSaving(true);
    try {
      // 1. Compress image to clean, sharp 400x400 data URL for optimal cloud storage
      const compressedDataUrl = await compressProfileImage(fileOrDataUrl);
      
      // 2. Set local state immediately for instant feedback
      setAvatarSrc(compressedDataUrl);
      setIsCustomAvatar(true);
      localStorage.setItem('custom_portfolio_avatar', compressedDataUrl);
      window.dispatchEvent(new Event('avatarUpdated'));

      // 3. Save permanently to Firebase Firestore
      await saveProfileToFirestore({
        avatarUrl: compressedDataUrl,
      });

      setLastSavedAt(new Date());
    } catch (error) {
      console.error('Failed to update and persist avatar:', error);
      throw error;
    } finally {
      setIsSaving(false);
    }
  };

  const removeAvatar = async () => {
    setIsSaving(true);
    try {
      setAvatarSrc('/image.jpg');
      setIsCustomAvatar(false);
      localStorage.removeItem('custom_portfolio_avatar');
      window.dispatchEvent(new Event('avatarUpdated'));

      await removeProfileAvatarFromFirestore();
      setLastSavedAt(new Date());
    } catch (error) {
      console.error('Failed to remove avatar from Firestore:', error);
      throw error;
    } finally {
      setIsSaving(false);
    }
  };

  const updateProfile = async (updatedData: Partial<ProfileInfo>) => {
    setIsSaving(true);
    try {
      setProfile((prev) => ({
        ...prev,
        ...updatedData,
      }));

      // Cache locally
      if (updatedData.name) localStorage.setItem('custom_portfolio_name', updatedData.name);
      if (updatedData.title) localStorage.setItem('custom_portfolio_title', updatedData.title);
      if (updatedData.phone) localStorage.setItem('custom_portfolio_phone', updatedData.phone);
      if (updatedData.email) localStorage.setItem('custom_portfolio_email', updatedData.email);
      if (updatedData.location) localStorage.setItem('custom_portfolio_location', updatedData.location);

      // Save permanently to Firebase Firestore
      const persistentPayload: PersistentProfile = {};
      if (updatedData.name) persistentPayload.name = updatedData.name;
      if (updatedData.title) persistentPayload.title = updatedData.title;
      if (updatedData.phone) persistentPayload.phone = updatedData.phone;
      if (updatedData.email) persistentPayload.email = updatedData.email;
      if (updatedData.location) persistentPayload.location = updatedData.location;
      if (updatedData.bio) persistentPayload.bio = updatedData.bio;
      if (updatedData.summary) persistentPayload.summary = updatedData.summary;

      await saveProfileToFirestore(persistentPayload);
      setLastSavedAt(new Date());
    } catch (error) {
      console.error('Failed to save profile changes to Firestore:', error);
      throw error;
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ProfileContext.Provider
      value={{
        profile,
        avatarSrc,
        isCustomAvatar,
        isSaving,
        lastSavedAt,
        updateProfile,
        updateAvatarFile,
        removeAvatar,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
};
