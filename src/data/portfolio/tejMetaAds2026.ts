/**
 * Meta Ads run by Tej Pratap, 1 January to 26 December 2026.
 * Source: Lead_Generation_Ads_Report_2026.pdf, built from Meta Ads Manager reports.
 * These were Tej's own Meta Ads campaigns, not Calibre Associates client accounts.
 * Figures are copied as reported; do not round or recalculate them.
 */

export interface MetaAdsCategory {
  name: string;
  type: string;
  results: string;
  resultLabel: 'conversations' | 'signups';
  spend: string;
  costEach: string;
  impressions: string;
}

export const TEJ_META_ADS_2026 = {
  period: '1 January to 26 December 2026',
  totals: {
    spend: '₹1,65,182',
    categories: 7,
    conversations: '4,771',
    signups: '2,554',
    impressions: '64,15,795',
    impressionsShort: '6.4 million',
  },
  categories: [
    { name: 'Hospital', type: 'Healthcare', results: '839', resultLabel: 'conversations', spend: '₹76,476', costEach: '₹91.15', impressions: '41,98,046' },
    { name: 'Raw Honey', type: 'Food product', results: '2,508', resultLabel: 'conversations', spend: '₹28,873', costEach: '₹11.51', impressions: '9,73,161' },
    { name: 'Dating Website', type: 'Online platform', results: '2,554', resultLabel: 'signups', spend: '₹24,999', costEach: '₹9.79', impressions: '2,11,419' },
    { name: 'Academy', type: 'Education', results: '1,071', resultLabel: 'conversations', spend: '₹24,206', costEach: '₹22.60', impressions: '8,07,118' },
    { name: 'Ghee', type: 'Food product', results: '88', resultLabel: 'conversations', spend: '₹5,185', costEach: '₹58.92', impressions: '1,15,208' },
    { name: 'Video Editing Services', type: 'Creative service', results: '245', resultLabel: 'conversations', spend: '₹4,821', costEach: '₹19.68', impressions: '88,944' },
    { name: 'Shop on Rent', type: 'Property', results: '20', resultLabel: 'conversations', spend: '₹622', costEach: '₹31.08', impressions: '21,899' },
  ] as MetaAdsCategory[],
};
