/** Sitemap → Portfolio: one file per page, ported from mooglelabs.com. */
import type { ServicePageData } from "@/lib/service-types";
import aiPoweredCalorieCounterApp from "./ai-powered-calorie-counter-app";
import aiPoweredAssetManagementPlatform from "./ai-powered-asset-management-platform";
import aiPoweredReviewManagement from "./ai-powered-review-management";
import enterpriseAiKnowledgeAssistantPlatform from "./enterprise-ai-knowledge-assistant-platform";
import androidDevopsAutomation from "./android-devops-automation";
import awsDevopsInfrastructureAutomation from "./aws-devops-infrastructure-automation";
import aiFacialRecognitionAttendanceSystem from "./ai-facial-recognition-attendance-system";
import aiSkillEvaluationSchoolsOffices from "./ai-skill-evaluation-schools-offices";
import aiSkillAssessmentQuestionGenerator from "./ai-skill-assessment-question-generator";
import aiJobRecommendationSystem from "./ai-job-recommendation-system";
import aiPoweredPersonalYogaInstructorApp from "./ai-powered-personal-yoga-instructor-app";
import aiAutomatedCallQualityMonitoring from "./ai-automated-call-quality-monitoring";
import decentralizedAdvertisingPlatform from "./decentralized-advertising-platform";
import aiPoweredDrowsyDrivingDetectionSystem from "./ai-powered-drowsy-driving-detection-system";
import aiPoweredScreenDamageDetection from "./ai-powered-screen-damage-detection";

export const PORTFOLIO_PAGES: Record<string, ServicePageData> = Object.fromEntries(
  [
    aiPoweredCalorieCounterApp,
    aiPoweredAssetManagementPlatform,
    aiPoweredReviewManagement,
    enterpriseAiKnowledgeAssistantPlatform,
    androidDevopsAutomation,
    awsDevopsInfrastructureAutomation,
    aiFacialRecognitionAttendanceSystem,
    aiSkillEvaluationSchoolsOffices,
    aiSkillAssessmentQuestionGenerator,
    aiJobRecommendationSystem,
    aiPoweredPersonalYogaInstructorApp,
    aiAutomatedCallQualityMonitoring,
    decentralizedAdvertisingPlatform,
    aiPoweredDrowsyDrivingDetectionSystem,
    aiPoweredScreenDamageDetection,
  ].map((p) => [p.slug, p]),
);
