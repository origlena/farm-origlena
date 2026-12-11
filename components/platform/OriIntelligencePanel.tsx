'use client';

import React, { useState } from 'react';
import { ArrowRight, Cpu, Info, RotateCcw } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import {
  ASSISTANT_TOPIC_SOURCES,
  classifyAssistantTopic,
  type AssistantTopicId,
} from '@/lib/intelligence/assistant';
import { getModuleById, type OriModuleId } from '@/lib/ecosystem/modules';
import { ModuleIcon } from '@/components/ui/ModuleIcon';

export type FarmerFieldContextId = 'unlinked' | 'samplePlotA';

interface ConversationTurn {
  id: string;
  question: string;
  topicId: AssistantTopicId;
  requiredModules: readonly OriModuleId[];
  fieldLabel: string;
}

const TOPIC_ORDER: readonly AssistantTopicId[] = [
  'soil',
  'weather',
  'crop-plan',
  'irrigation',
  'crop-health',
  'market',
];

interface OriIntelligencePanelProps {
  fieldContext: FarmerFieldContextId;
  onFieldContextChange: (next: FarmerFieldContextId) => void;
}

export function OriIntelligencePanel({
  fieldContext,
  onFieldContextChange,
}: OriIntelligencePanelProps) {
  const { t, v2 } = useLanguage();
  const [input, setInput] = useState('');
  const [turns, setTurns] = useState<ConversationTurn[]>([]);

  const submitQuestion = (questionText: string, explicitTopic?: AssistantTopicId) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;
    const topicId = explicitTopic ?? classifyAssistantTopic(trimmed);
    const requiredModules = ASSISTANT_TOPIC_SOURCES[topicId];
    setTurns((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${prev.length}`,
        question: trimmed,
        topicId,
        requiredModules,
        fieldLabel: v2.oriconnect.fieldContexts[fieldContext],
      },
    ]);
    setInput('');
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitQuestion(input);
  };

  return (
    <div className="space-y-6">
      {/* Assistant Header & Field Context Selector */}
      <div className="flex flex-col gap-4 border-b border-[#DED9CA] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium text-[#183B2E]">{v2.assistant.kicker}</p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#252D28] sm:text-3xl">
            {v2.assistant.title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#525E57] sm:text-base">
            {v2.assistant.subtitle}
          </p>
        </div>

        <div className="w-full shrink-0 sm:w-auto">
          <label
            htmlFor="assistant-field-context"
            className="block text-xs font-medium text-[#525E57]"
          >
            {v2.assistant.contextLabel}
          </label>
          <select
            id="assistant-field-context"
            value={fieldContext}
            onChange={(e) =>
              onFieldContextChange(e.target.value as FarmerFieldContextId)
            }
            className="mt-1.5 min-h-[42px] w-full rounded border border-[#DED9CA] bg-white px-3 py-2 text-sm font-medium text-[#252D28] focus:border-[#183B2E] sm:min-w-[290px]"
          >
            <option value="unlinked">{v2.oriconnect.fieldContexts.unlinked}</option>
            <option value="samplePlotA">
              {v2.oriconnect.fieldContexts.samplePlotA}
            </option>
          </select>
        </div>
      </div>

      {/* Honest AI Connection Disclaimer */}
      <div className="flex items-start gap-3 rounded border border-[#C46B45]/40 bg-white p-4">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#C46B45]" aria-hidden="true" />
        <div className="text-sm leading-relaxed text-[#525E57]">
          <p className="font-semibold text-[#252D28]">{v2.assistant.disclaimerTitle}</p>
          <p className="mt-1">{v2.assistant.disclaimerBody}</p>
        </div>
      </div>

      {/* Suggested Agricultural Question Categories */}
      <div>
        <h2 className="text-sm font-semibold text-[#252D28]">
          {v2.assistant.suggestedTitle}
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {TOPIC_ORDER.map((topicId) => {
            const topic = v2.assistant.topics[topicId];
            return (
              <button
                key={topicId}
                type="button"
                onClick={() => submitQuestion(topic.sampleQuestion, topicId)}
                className="flex min-h-[56px] flex-col justify-between rounded border border-[#DED9CA] bg-white p-3.5 text-left transition-colors hover:border-[#183B2E]"
              >
                <span className="text-xs font-semibold text-[#183B2E]">
                  {topic.label}
                </span>
                <span className="mt-1 text-sm text-[#525E57]">
                  {topic.sampleQuestion}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Conversational Thread Surface */}
      <div className="rounded border border-[#DED9CA] bg-white">
        <div className="flex items-center justify-between border-b border-[#DED9CA] bg-[#F4F1E7]/65 px-5 py-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#183B2E]">
            <Cpu className="h-4 w-4 text-[#D5A64A]" aria-hidden="true" />
            <span>{v2.assistant.farmerContextValue}</span>
          </div>
          {turns.length > 0 ? (
            <button
              type="button"
              onClick={() => setTurns([])}
              className="inline-flex min-h-[34px] items-center gap-1.5 text-xs font-medium text-[#525E57] hover:text-[#183B2E]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{v2.assistant.clearButton}</span>
            </button>
          ) : null}
        </div>

        <div className="min-h-[260px] space-y-6 p-5 sm:p-6">
          {turns.length === 0 ? (
            <div className="flex min-h-[210px] flex-col items-center justify-center text-center">
              <p className="max-w-lg text-sm leading-relaxed text-[#525E57]">
                {v2.assistant.emptyPrompt}
              </p>
            </div>
          ) : (
            turns.map((turn) => (
              <div key={turn.id} className="space-y-4">
                {/* User Message */}
                <div className="ml-auto max-w-2xl rounded border border-[#183B2E] bg-[#183B2E] p-4 text-[#F4F1E7]">
                  <p className="text-xs font-medium text-[#D5A64A]">
                    {v2.assistant.userLabel} · {turn.fieldLabel}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-white">
                    {turn.question}
                  </p>
                </div>

                {/* Source-Aware Foundation Response */}
                <div className="max-w-3xl rounded border border-[#DED9CA] bg-[#F4F1E7]/55 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DED9CA] pb-3">
                    <span className="text-xs font-semibold text-[#183B2E]">
                      {v2.assistant.assistantLabel}
                    </span>
                    <span className="text-xs font-medium text-[#C46B45]">
                      {v2.assistant.statusBadgeText}
                    </span>
                  </div>

                  <p className="mt-3 text-sm font-medium leading-relaxed text-[#252D28]">
                    {v2.assistant.foundationReplyLead}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#525E57]">
                    {v2.assistant.foundationReplyDetail}
                  </p>

                  {/* Source Attribution Block */}
                  <div className="mt-4 border-t border-[#DED9CA] pt-3.5">
                    <p className="text-xs font-semibold text-[#183B2E]">
                      {v2.assistant.plannedSourcesLabel} (
                      {v2.assistant.topics[turn.topicId].label})
                    </p>
                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {turn.requiredModules.map((modId) => {
                        const mod = getModuleById(modId);
                        if (!mod) return null;
                        return (
                          <div
                            key={modId}
                            className="flex items-start gap-2.5 rounded border border-[#DED9CA] bg-white p-3"
                          >
                            <ModuleIcon
                              moduleId={modId}
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#183B2E]"
                            />
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-[#252D28]">
                                {mod.name}
                              </p>
                              <p className="mt-0.5 text-xs text-[#525E57]">
                                {t.modules[modId].shortRole}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Simple Message Input */}
        <form
          onSubmit={handleSubmit}
          className="border-t border-[#DED9CA] bg-[#F4F1E7]/50 p-4 sm:p-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="ori-intelligence-input" className="sr-only">
              {v2.assistant.inputPlaceholder}
            </label>
            <input
              id="ori-intelligence-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={v2.assistant.inputPlaceholder}
              className="min-h-[46px] flex-1 rounded border border-[#DED9CA] bg-white px-4 py-2.5 text-sm text-[#252D28] placeholder:text-[#525E57]/70 focus:border-[#183B2E]"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded bg-[#183B2E] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#112B21] disabled:cursor-not-allowed disabled:opacity-55"
            >
              <span>{v2.assistant.sendButton}</span>
              <ArrowRight className="h-4 w-4 text-[#D5A64A]" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
