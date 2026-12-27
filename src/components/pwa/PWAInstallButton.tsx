import React, { useState } from 'react';
import { Download, Share, PlusSquare } from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';
import { Modal } from '../ui/Modal';

interface PWAInstallButtonProps {
  collapsed?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ collapsed = false }) => {
  const { canInstall, isIOS, hasNativePrompt, promptInstall } = usePWAInstall();
  const [iosModalOpen, setIosModalOpen] = useState(false);

  if (!canInstall) return null;

  const handleClick = async () => {
    if (hasNativePrompt) {
      await promptInstall();
    } else if (isIOS) {
      setIosModalOpen(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-semibold text-blue-700 bg-blue-50/80 hover:bg-blue-100/90 border border-blue-100/80 transition-colors cursor-pointer ${
          collapsed ? 'justify-center px-0' : ''
        }`}
        title={collapsed ? 'Install App' : undefined}
        aria-label="Install NIEVE app"
      >
        <Download className="w-4 h-4 shrink-0" />
        {!collapsed && <span className="truncate">Install App</span>}
      </button>

      <Modal
        isOpen={iosModalOpen}
        onClose={() => setIosModalOpen(false)}
        title="Install NIEVE on iPhone or iPad"
        description="Launch NIEVE full-screen from your home screen."
        size="sm"
      >
        <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
          <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-50 border border-slate-200/80">
            <Share className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <span>
              Tap the <strong className="font-semibold text-slate-900">Share</strong> button in Safari&apos;s toolbar.
            </span>
          </div>
          <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-50 border border-slate-200/80">
            <PlusSquare className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <span>
              Scroll down and select <strong className="font-semibold text-slate-900">Add to Home Screen</strong>, then tap <strong className="font-semibold text-slate-900">Add</strong>.
            </span>
          </div>
        </div>
      </Modal>
    </>
  );
};
