'use client';

import { cn } from '@/lib/utils';
import React from 'react';

interface InfoCardProps {
  children: React.ReactNode;
  className?: string;
  bg?: string;
}

export function InfoCard({ children, className, bg }: InfoCardProps) {
  return (
    <div className={cn('rounded-lg p-4 text-center', bg, className)}>
      {children}
    </div>
  );
}
