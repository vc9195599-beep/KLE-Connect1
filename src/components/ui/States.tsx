/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AlertCircle, CheckCircle2, Loader2, Search } from 'lucide-react';
import { Button } from './Button';

interface EmptyStateProps {
  title: string;
  message: string;
  onAction?: () => void;
  actionLabel?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ title, message, onAction, actionLabel }) => (
  <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center shadow-sm">
    <Search className="w-12 h-12 text-slate-300 mx-auto mb-3" />
    <h3 className="text-lg font-extrabold text-slate-800">{title}</h3>
    <p className="text-slate-500 text-sm mt-1 max-w-sm mx-auto">{message}</p>
    {onAction && actionLabel && (
      <div className="mt-6">
        <Button onClick={onAction} variant="primary" size="sm">
          {actionLabel}
        </Button>
      </div>
    )}
  </div>
);

interface SuccessBannerProps {
  title: string;
  message: string;
}

export const SuccessBanner: React.FC<SuccessBannerProps> = ({ title, message }) => (
  <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center text-green-800 space-y-2">
    <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto" />
    <h4 className="font-extrabold text-lg">{title}</h4>
    <p className="text-xs">{message}</p>
  </div>
);

interface ErrorBannerProps {
  message: string;
}

export const ErrorBanner: React.FC<ErrorBannerProps> = ({ message }) => (
  <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-red-800 flex items-center space-x-3 text-xs font-semibold">
    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
    <span>{message}</span>
  </div>
);
