/** Sitemap → Services → AI & ML: one file per page, ported from mooglelabs.com. */
import type { ServicePageData } from "@/lib/service-types";
import aiChatbotDevelopment from "./ai-chatbot-development";
import generativeAiServices from "./generative-ai-services";
import computerVisionServices from "./computer-vision-services";
import machineLearning from "./machine-learning";
import naturalLanguageProcessingDevelopmentServices from "./natural-language-processing-development-services";
import predictiveAnalyticsServices from "./predictive-analytics-services";
import deepLearningServices from "./deep-learning-services";
import sentimentAnalysis from "./sentiment-analysis";
import aiDevelopmentCompanyCanada from "./ai-development-company-canada";
import aiDevelopmentCompanyUsa from "./ai-development-company-usa";

export const AI_ML_PAGES: Record<string, ServicePageData> = Object.fromEntries(
  [
    aiChatbotDevelopment,
    generativeAiServices,
    computerVisionServices,
    machineLearning,
    naturalLanguageProcessingDevelopmentServices,
    predictiveAnalyticsServices,
    deepLearningServices,
    sentimentAnalysis,
    aiDevelopmentCompanyCanada,
    aiDevelopmentCompanyUsa,
  ].map((p) => [p.slug, p]),
);
