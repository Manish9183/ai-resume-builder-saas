import { SubscriptionLevel } from "./subscription";

export function canCreateResume(
  subscriptionLevel: SubscriptionLevel,
  currentResumeCount: number,
) {
  const maxResumeMap: Record<SubscriptionLevel, number> = {
    free: 3,
    pro: 3,
    pro_plus: Infinity,
  };

  const maxResumes = maxResumeMap[subscriptionLevel];

  return currentResumeCount < maxResumes;
}

export function canUseAITools(subscriptionLevel: SubscriptionLevel) {
  return ["free", "pro", "pro_plus"].includes(subscriptionLevel);
}

export function canUseCustomizations(subscriptionLevel: SubscriptionLevel) {
  return ["free", "pro", "pro_plus"].includes(subscriptionLevel);
}
