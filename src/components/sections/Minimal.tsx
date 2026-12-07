'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/Card';

export function Minimal() {
  return (
    <Card variant="outlined">
      <CardContent>
        <h2>Test</h2>
        <p>Minimal test</p>
      </CardContent>
    </Card>
  );
}