import { env } from './env';

export type FeatureFlag = keyof typeof env.features;

export const features: Readonly<Record<FeatureFlag, boolean>> = env.features;

export const isEnabled = (flag: FeatureFlag): boolean => features[flag];
