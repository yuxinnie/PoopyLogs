import React from 'react';
import { BristolShape, PoopColor, Fact } from './types';
import { Cloud, CloudRain, CloudLightning, Disc, Circle, Droplets, Wind } from 'lucide-react';

export const ZEN_FACTS: Fact[] = [
  { id: 1, text: "Don't push, let gravity do the work." },
  { id: 2, text: "Relax your jaw, relax your gut." },
  { id: 3, text: "Breathe in... Breathe out..." },
  { id: 4, text: "Think of a flowing river." },
  { id: 5, text: "Your body knows what to do." },
];

export const FUN_FACTS: Fact[] = [
  { id: 1, text: "While you were here, 300 kittens were born on Earth." },
  { id: 2, text: "You are now lighter than you were 5 minutes ago." },
  { id: 3, text: "Sloths only poop once a week. You're doing great." },
  { id: 4, text: "Wombats poop in cubes. You are normal." },
  { id: 5, text: "Great job completing the paperwork." },
];

export const SHAPE_CONFIG: Record<BristolShape, { label: string; icon: React.ReactNode; description: string }> = {
  [BristolShape.HardLumps]: { label: 'Rabbit Pebbles', icon: <Circle className="w-8 h-8" />, description: 'Hard & Separate' },
  [BristolShape.LumpySausage]: { label: 'Nutty Bar', icon: <Disc className="w-8 h-8" />, description: 'Lumpy Sausage' },
  [BristolShape.CrackedSausage]: { label: 'Cracked Log', icon: <Cloud className="w-8 h-8" />, description: 'Sausage with cracks' },
  [BristolShape.SmoothSausage]: { label: 'Smooth Snake', icon: <Wind className="w-8 h-8" />, description: 'Smooth & Soft' },
  [BristolShape.SoftBlobs]: { label: 'Soft Clouds', icon: <CloudRain className="w-8 h-8" />, description: 'Soft blobs' },
  [BristolShape.Mushy]: { label: 'Muddy Puddle', icon: <CloudLightning className="w-8 h-8" />, description: 'Mushy consistency' },
  [BristolShape.Liquid]: { label: 'Water Slide', icon: <Droplets className="w-8 h-8" />, description: 'Entirely Liquid' },
};

export const COLOR_CONFIG: Record<PoopColor, { label: string; hex: string }> = {
  brown: { label: 'Classic Brown', hex: '#8D6E63' },
  green: { label: 'Veggie Green', hex: '#A5D6A7' },
  yellow: { label: 'Goldilocks', hex: '#FFF59D' },
  black: { label: 'Midnight', hex: '#424242' },
  red: { label: 'Alert Red', hex: '#EF9A9A' },
};
