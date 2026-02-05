import React from 'react';

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export interface Discipline {
  id: string;
  name: string;
  // Fix: Added React import to resolve the 'React' namespace when using React.ReactNode
  icon: React.ReactNode;
  description: string;
}

export enum FormType {
  DATA_SHARE = 'I want to share data',
  DEMO = 'I want a demo'
}