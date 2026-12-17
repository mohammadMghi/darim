 export type Tone = 'danger' | 'warning' | 'neutral';

export type RequestItem = {
  id: number;
  title: string;
  description: string;
  date: string;
  image: string;
  tags: { label: string; tone: Tone }[];
};