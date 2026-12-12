import React, { useState } from 'react';
import { Layers, ArrowRight, Code2, CheckCircle2, Sliders, Sparkles, Box } from 'lucide-react';
import { SectionArchitecture, SectionId } from '../../types';
import { SectionHeader } from '../ui/SectionHeader';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Tabs } from '../ui/Tabs';
import { Modal } from '../ui/Modal';
import { useNavigation } from '../../context/NavigationContext';

interface SectionFoundationViewProps {
  architecture: SectionArchitecture;
  badge?: string;
  badgeVariant?: 'brand' | 'info' | 'success' | 'warning' | 'neutral';
  customActions?: React.ReactNode;
  children?: React.ReactNode;
}

export const SectionFoundationView: React.FC<SectionFoundationViewProps> = ({
  architecture,
  badge,
  badgeVariant = 'brand',
  customActions,
  children,
}) => {
  const { setActiveSection } = useNavigation();
  const [activeTab, setActiveTab] = useState<string>('modules');
  const [inspectModalOpen, setInspectModalOpen] = useState(false);
  const [selectedSubModule, setSelectedSubModule] = useState<{
    name: string;
    description: string;
    targetComponent: string;
  } | null>(null);

  const tabs = [
    { id: 'modules', label: 'Modular Subcomponents', count: architecture.plannedSubModules.length },
    { id: 'architecture', label: 'Technical Architecture' },
    { id: 'slots', label: 'Extension Slots' },
  ];

  return (
    <div className="space-y-6">
      {/* Reusable Section Header */}
      <SectionHeader
        title={architecture.title}
        description={architecture.subtitle}
        category={architecture.category}
        badge={badge || 'Foundation Ready'}
        badgeVariant={badgeVariant}
        actions={
          customActions || (
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Code2 className="w-3.5 h-3.5" />}
                onClick={() => setInspectModalOpen(true)}
              >
                Inspect Schema
              </Button>
            </div>
          )
        }
      />

      {/* Tabs navigation for foundation inspect */}
      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* Tab Content 1: Modular Subcomponents */}
      {activeTab === 'modules' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-800 tracking-tight">
              Planned Modular Components for {architecture.title}
            </h3>
            <span className="text-xs text-slate-600">
              Ready for feature development
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {architecture.plannedSubModules.map((subMod, idx) => (
              <Card
                key={idx}
                variant="interactive"
                padding="md"
                onClick={() => {
                  setSelectedSubModule(subMod);
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 font-mono text-xs font-bold shrink-0">
                      0{idx + 1}
                    </div>
                    <div className="flex flex-col">
                      <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {subMod.name}
                      </h4>
                      <code className="text-[11px] text-blue-700/80 font-mono mt-0.5">
                        &lt;{subMod.targetComponent} /&gt;
                      </code>
                    </div>
                  </div>
                  <Badge variant="outline" size="sm">
                    Slot
                  </Badge>
                </div>
                <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                  {subMod.description}
                </p>
                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                  <span className="flex items-center gap-1.5 text-emerald-700 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    Isolated State Ready
                  </span>
                  <span className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                    Details <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Card>
            ))}
          </div>

          {children && <div className="mt-6">{children}</div>}
        </div>
      )}

      {/* Tab Content 2: Technical Architecture */}
      {activeTab === 'architecture' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card padding="md">
            <CardHeader>
              <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-1">
                <Sliders className="w-4 h-4" />
              </div>
              <CardTitle className="text-sm">State Architecture</CardTitle>
              <CardDescription className="text-xs">
                Isolated context & hooks
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 font-mono text-xs text-slate-800">
                {architecture.technicalReadiness.stateManagement}
              </div>
              <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                Clean state isolation ensures section mutations do not trigger global application re-renders.
              </p>
            </CardContent>
          </Card>

          <Card padding="md">
            <CardHeader>
              <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-1">
                <Box className="w-4 h-4" />
              </div>
              <CardTitle className="text-sm">Component Slot</CardTitle>
              <CardDescription className="text-xs">
                File & directory registry
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 font-mono text-xs text-slate-800">
                {architecture.technicalReadiness.componentSlot}
              </div>
              <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                Direct component file mapping ready for future sub-component imports and service handlers.
              </p>
            </CardContent>
          </Card>

          <Card padding="md">
            <CardHeader>
              <div className="w-8 h-8 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 mb-1">
                <Layers className="w-4 h-4" />
              </div>
              <CardTitle className="text-sm">Responsive Support</CardTitle>
              <CardDescription className="text-xs">
                Adaptive layout tiers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800 font-medium">
                {architecture.technicalReadiness.responsiveSupport}
              </div>
              <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                Adheres strictly to mobile-first responsive guidelines across handheld, tablet, and desktop viewports.
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Tab Content 3: Extension Slots */}
      {activeTab === 'slots' && (
        <Card padding="lg">
          <div className="flex flex-col items-center text-center max-w-xl mx-auto py-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mb-3">
              <Sparkles className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900 tracking-tight mb-1">
              Extension Boundary for {architecture.title}
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
              This module is decoupled and ready. When adding functional business logic or data layers, you can build directly into the registered sub-components without refactoring the navigation or layout shell.
            </p>
            <div className="flex items-center gap-3">
              <Button
                variant="primary"
                size="sm"
                onClick={() => setActiveSection('home')}
              >
                Return to Home
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Submodule Detail Modal */}
      <Modal
        isOpen={Boolean(selectedSubModule)}
        onClose={() => setSelectedSubModule(null)}
        title={selectedSubModule?.name || 'Submodule Information'}
        description={`Component Slot: ${selectedSubModule?.targetComponent}`}
        size="md"
      >
        {selectedSubModule && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 block mb-1">
                Submodule Purpose
              </span>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                {selectedSubModule.description}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-100">
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 block mb-1">
                Implementation Target
              </span>
              <code className="text-xs font-mono text-blue-900 font-semibold block">
                export const {selectedSubModule.targetComponent}: React.FC = () =&gt; &#123; ... &#125;
              </code>
            </div>
          </div>
        )}
      </Modal>

      {/* Technical Inspection Modal */}
      <Modal
        isOpen={inspectModalOpen}
        onClose={() => setInspectModalOpen(false)}
        title={`${architecture.title} - Foundation Schema`}
        description="JSON architecture definition for this educational section."
        size="lg"
      >
        <pre className="p-4 rounded-xl bg-slate-900 text-slate-100 text-xs font-mono overflow-x-auto">
          {JSON.stringify(architecture, null, 2)}
        </pre>
      </Modal>
    </div>
  );
};
