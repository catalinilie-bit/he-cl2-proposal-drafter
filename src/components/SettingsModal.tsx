'use client';

import { useState, useEffect } from 'react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const [apiKey, setApiKey] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const stored = localStorage.getItem('anthropic_api_key') || '';
      setApiKey(stored);
      setSaved(false);
    }
  }, [isOpen]);

  const handleSave = () => {
    localStorage.setItem('anthropic_api_key', apiKey);
    setSaved(true);
    setTimeout(() => onClose(), 600);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="bg-gradient-to-r from-eu-navy to-eu-blue px-6 py-4">
          <h2 className="text-base font-bold text-white">Settings</h2>
          <p className="text-xs text-blue-200/80">Configure your AI engine</p>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-1.5">
              Anthropic API Key
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-ant-..."
              className="w-full px-3 py-2.5 border border-eu-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-eu-accent bg-eu-lighter"
            />
            <p className="text-[11px] text-eu-muted mt-1.5 leading-relaxed">
              Your key is stored locally in your browser and sent directly to Anthropic.
              Get a key at{' '}
              <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noopener noreferrer" className="text-eu-accent hover:underline font-medium">
                console.anthropic.com
              </a>
            </p>
          </div>

          <div className="bg-eu-light rounded-xl p-3 border border-eu-border">
            <p className="text-xs font-semibold text-eu-navy mb-1">AI Engine</p>
            <p className="text-[11px] text-eu-muted">Claude Sonnet 4 — optimised for proposal analysis and drafting</p>
          </div>
        </div>

        <div className="flex justify-end gap-2 px-6 py-4 border-t border-eu-border bg-eu-lighter">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-eu-muted hover:bg-white rounded-xl transition-colors border border-eu-border"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!apiKey.trim()}
            className="px-5 py-2 text-sm bg-eu-blue text-white rounded-xl hover:bg-eu-navy transition-colors font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            {saved ? 'Saved!' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
}
