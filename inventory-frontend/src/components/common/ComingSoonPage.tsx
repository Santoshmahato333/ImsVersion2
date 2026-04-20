'use client';

import { PageWrapper } from '@/components/layout/PageWrapper';
import { Card } from '@/components/ui/Card';

interface ComingSoonPageProps {
  title: string;
  description: string;
}

export function ComingSoonPage({ title, description }: ComingSoonPageProps) {
  return (
    <PageWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-secondary-900">{title}</h1>
          <p className="text-secondary-600 mt-1">{description}</p>
        </div>

        <Card>
          <div className="py-12 text-center">
            <p className="text-lg font-semibold text-secondary-900">{title} module coming soon</p>
            <p className="text-secondary-600 mt-2">This page route is now active and ready for feature implementation.</p>
          </div>
        </Card>
      </div>
    </PageWrapper>
  );
}
