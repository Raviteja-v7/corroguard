export interface CorrosionType {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  mechanism: string;
  commonCauses: string[];
  prevention: string[];
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  affectedMaterials: string[];
  placeholderColor?: string; // Optional, we might generate this dynamically or ignore
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}