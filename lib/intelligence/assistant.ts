import type { OriModuleId } from '@/lib/ecosystem/modules';

export type AssistantTopicId =
  | 'soil'
  | 'weather'
  | 'crop-plan'
  | 'irrigation'
  | 'crop-health'
  | 'market';

export interface AssistantSourcePlan {
  topicId: AssistantTopicId;
  requiredModules: readonly OriModuleId[];
}

export const ASSISTANT_TOPIC_SOURCES: Record<AssistantTopicId, readonly OriModuleId[]> = {
  soil: ['oriscan', 'origrow'],
  weather: ['orisky', 'oriflow'],
  'crop-plan': ['origrow', 'oriscan', 'orisky'],
  irrigation: ['oriflow', 'orisky'],
  'crop-health': ['oricare', 'oriserve'],
  market: ['orimandi', 'origrow'],
};

/**
 * Classifies a farmer's message into a relevant Ori module routing preview
 * without generating unverified agricultural recommendations.
 */
export function classifyAssistantTopic(input: string): AssistantTopicId {
  const text = input.toLowerCase();
  if (
    text.includes('soil') ||
    text.includes('ph') ||
    text.includes('fertil') ||
    text.includes('মাটি') ||
    text.includes('সার') ||
    text.includes('मिट्टी') ||
    text.includes('उर्वर')
  ) {
    return 'soil';
  }
  if (
    text.includes('rain') ||
    text.includes('weather') ||
    text.includes('climate') ||
    text.includes('বৃষ্টি') ||
    text.includes('আবহাওয়া') ||
    text.includes('मौसम') ||
    text.includes('बारिश')
  ) {
    return 'weather';
  }
  if (
    text.includes('water') ||
    text.includes('irrigat') ||
    text.includes('সেচ') ||
    text.includes('জল') ||
    text.includes('सिंचाई') ||
    text.includes('पानी')
  ) {
    return 'irrigation';
  }
  if (
    text.includes('pest') ||
    text.includes('disease') ||
    text.includes('leaf') ||
    text.includes('রোগ') ||
    text.includes('পোকা') ||
    text.includes('रोग') ||
    text.includes('कीट')
  ) {
    return 'crop-health';
  }
  if (
    text.includes('price') ||
    text.includes('mandi') ||
    text.includes('sell') ||
    text.includes('বাজার') ||
    text.includes('মান্ডি') ||
    text.includes('मंडी') ||
    text.includes('भाव')
  ) {
    return 'market';
  }
  return 'crop-plan';
}
