// TikTok creator stats.
// Engagement totals come from TikTok Analytics → Overview → 365 days (Dec 7, 2025 – Dec 6, 2026).
// Follower / video / help counts come from the logged comment + DM replies dataset.
export const tiktok = {
  handle: '@fahadgul.dev',
  url: 'https://www.tiktok.com/@fahadgul.dev',
  period: 'Dec 7, 2025 – Dec 6, 2026',

  // From TikTok Analytics (last 365 days)
  engagement: [
    { value: '862.8K', label: 'Post views' },
    { value: '28K', label: 'Likes' },
    { value: '5.2K', label: 'Comments' },
    { value: '1.3K', label: 'Shares' },
    { value: '7.5K', label: 'Profile views' },
  ],

  // Channel facts
  channel: [
    { value: '1.9K', label: 'Followers' },
    { value: '140', label: 'Videos published' },
  ],

  // Impact, counted from actual comment and DM replies (not estimated)
  impact: [
    {
      value: '1,727',
      label: 'People helped',
      detail: '665 unique commenters + 1,062 DM conversations, one-to-one',
    },
    {
      value: '2,085',
      label: 'Questions answered',
      detail: '1,023 comment replies + 1,062 DM replies',
    },
    {
      value: '~21.6K hrs',
      label: 'Estimated watch time',
      detail: '862.8K views × 1.5 min average video length ≈ 2.5 years',
    },
  ],

  // What people asked for help with. Keyword-matched, so one question can count in more than one topic.
  topics: [
    { label: 'AI & data science guidance', value: 283 },
    { label: 'University selection', value: 263 },
    { label: 'Cyber security guidance', value: 229 },
    { label: 'Skill & roadmap guidance', value: 228 },
    { label: 'Career & job advice', value: 143 },
    { label: 'Field / degree selection', value: 95 },
    { label: 'CGPA & academic performance', value: 88 },
  ],

  methodology:
    '“People helped” = distinct commenters (deduplicated by TikTok handle) plus every DM conversation. Topic counts are keyword-matched per question, so they don’t sum to 2,085. Watch time is an estimate (views × average video length), not a TikTok figure.',
};
