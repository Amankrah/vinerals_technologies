import { getPublishedArticles, type Article } from '@/content/articles';
import type { ArticleText } from './types';
import whatCustomSoftwareActuallyCostsSme from './what-custom-software-actually-costs-sme';
import buildBuyOrHybridSoftwareDecision from './build-buy-or-hybrid-software-decision';
import doYouNeedAiOrBetterSoftware from './do-you-need-ai-or-better-software';
import whatYouOwnTheCodeActuallyMeans from './what-you-own-the-code-actually-means';
import howToBriefASoftwareShop from './how-to-brief-a-software-shop';
import scopingMvpWithoutPaintingIntoCorner from './scoping-mvp-without-painting-into-corner';
import foodSystemsTraceabilitySoftwareSme from './food-systems-traceability-software-sme';
import isYourDataReadyForAiChecklist from './is-your-data-ready-for-ai-checklist';
import fiveYearCostSaasVsCustom from './five-year-cost-saas-vs-custom';
import whenNotToBuildCustomSoftware from './when-not-to-build-custom-software';

const TEXT: Record<string, ArticleText> = {
  'what-custom-software-actually-costs-sme': whatCustomSoftwareActuallyCostsSme,
  'build-buy-or-hybrid-software-decision': buildBuyOrHybridSoftwareDecision,
  'do-you-need-ai-or-better-software': doYouNeedAiOrBetterSoftware,
  'what-you-own-the-code-actually-means': whatYouOwnTheCodeActuallyMeans,
  'how-to-brief-a-software-shop': howToBriefASoftwareShop,
  'scoping-mvp-without-painting-into-corner': scopingMvpWithoutPaintingIntoCorner,
  'food-systems-traceability-software-sme': foodSystemsTraceabilitySoftwareSme,
  'is-your-data-ready-for-ai-checklist': isYourDataReadyForAiChecklist,
  'five-year-cost-saas-vs-custom': fiveYearCostSaasVsCustom,
  'when-not-to-build-custom-software': whenNotToBuildCustomSoftware,
};

/** Published articles in French, in the same order as the English ones. */
export function getFrenchArticles(): Article[] {
  return getPublishedArticles().map((article) => {
    const text = TEXT[article.slug];
    if (!text) throw new Error(`No French text for the article ${article.slug}`);
    return { ...article, ...text, author: { ...article.author, role: 'Notes d’atelier' } };
  });
}

export function getFrenchArticle(slug: string): Article | undefined {
  return getFrenchArticles().find((article) => article.slug === slug);
}
