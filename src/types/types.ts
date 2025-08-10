export type ElementType = 
  | 'text'
  | 'pointer'
  | 'image'
  | 'opener'
  | 'half-screen'
  | 'lower-third'
  | 'logo'
  | 'person'
  | 'embed'
  | 'button'
  | 'question';

export interface Position {
  x: number;
  y: number;
}

export interface ElementStyle {
  fontSize?: number;
  color?: string;
  backgroundColor?: string;
  borderRadius?: number;
  padding?: number;
  width?: number;
  height?: number;
  fontWeight?: string;
  fontFamily?: string;
  textAlign?: 'left' | 'center' | 'right';
  border?: string;
  opacity?: number;
}

export interface InteractiveElement {
  id: string;
  type: ElementType;
  startTime: number;
  endTime: number;
  position: Position;
  content: string;
  style: ElementStyle;
  action?: {
    type: 'link' | 'pause' | 'jump' | 'quiz';
    value?: string;
    targetTime?: number;
    options?: string[];
    correctAnswer?: number;
  };
  imageUrl?: string;
  width?: number;
  height?: number;
}

export interface TimelineElement extends InteractiveElement {
  duration: number;
  startPercent: number;
  widthPercent: number;
}

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
  explanation?: string;
}
