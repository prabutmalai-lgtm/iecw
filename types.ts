
// Add React import to fix namespace issues for type definitions
import React from 'react';

export interface Step {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface GeneratedCode {
  html: string;
  css: string;
  js: string;
  explanation: string;
}

export type Tab = 'guide' | 'generator' | 'resources';
