
export type MBTIType = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';

export interface Question {
  id: number;
  text: string;
  type: 'EI' | 'SN' | 'TF' | 'JP';
  options: {
    label: string;
    value: MBTIType;
    icon: string;
  }[];
}

export interface MBTIResult {
  title: string;
  characterName: string;
  description: string;
  imageUrl: string;
  match: string;
}

export enum AppState {
  START = 'START',
  QUIZ = 'QUIZ',
  LOADING = 'LOADING',
  RESULT = 'RESULT'
}
