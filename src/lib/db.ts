import { collection, addDoc, getDocs, query, where, orderBy, Timestamp } from 'firebase/firestore';
import { db } from './firebase';

// Types
export interface Campaign {
  id?: string;
  clientId: string;
  name: string;
  brand: string;
  offer: string;
  description: string;
  color: string;
  hasSpinWheel: boolean;
  whatsappNumber: string;
  expiresAt: Timestamp;
  createdAt: Timestamp;
  status: 'Active' | 'Draft' | 'Ended';
}

export interface Lead {
  id?: string;
  campaignId: string;
  name: string;
  phone: string;
  offerClaimed: string;
  status: 'Claimed' | 'Pending';
  createdAt: Timestamp;
}

export interface Scan {
  id?: string;
  campaignId: string;
  device: string;
  scannedAt: Timestamp;
}

// --- Campaigns ---

export const createCampaign = async (campaignData: Omit<Campaign, 'id' | 'createdAt'>) => {
  try {
    const docRef = await addDoc(collection(db, 'campaigns'), {
      ...campaignData,
      createdAt: Timestamp.now()
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding campaign: ", error);
    throw error;
  }
};

export const getClientCampaigns = async (clientId: string) => {
  try {
    const q = query(
      collection(db, 'campaigns'), 
      where("clientId", "==", clientId),
      orderBy("createdAt", "desc")
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Campaign[];
  } catch (error) {
    console.error("Error getting campaigns: ", error);
    throw error;
  }
};

// --- Leads ---

export const createLead = async (leadData: Omit<Lead, 'id' | 'createdAt'>) => {
  try {
    const docRef = await addDoc(collection(db, 'leads'), {
      ...leadData,
      createdAt: Timestamp.now()
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding lead: ", error);
    throw error;
  }
};

export const getCampaignLeads = async (campaignId: string) => {
  try {
    const q = query(
      collection(db, 'leads'), 
      where("campaignId", "==", campaignId),
      orderBy("createdAt", "desc")
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Lead[];
  } catch (error) {
    console.error("Error getting leads: ", error);
    throw error;
  }
};

// --- Scans ---

export const recordScan = async (campaignId: string, device: string) => {
  try {
    const docRef = await addDoc(collection(db, 'scans'), {
      campaignId,
      device,
      scannedAt: Timestamp.now()
    });
    return docRef.id;
  } catch (error) {
    console.error("Error recording scan: ", error);
    throw error;
  }
};
