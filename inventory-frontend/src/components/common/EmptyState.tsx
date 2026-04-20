'use client';

import { Package } from 'lucide-react';
import { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({ title, description, icon, action }: EmptyStateProps) {
  return (
    <div className="text-center py-12">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary-100 mb-4">
        {icon || <Package className="w-8 h-8 text-secondary-400" />}
      </div>
      <h3 className="text-lg font-medium text-secondary-900 mb-1">{title}</h3>
      {description && (
        <p className="text-sm text-secondary-500 mb-4">{description}</p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
