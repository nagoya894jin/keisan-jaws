/** 2026年分のふるさと納税の締め切り（日本時間 2026年12月31日）まで、今日を入れてあと何日か。過ぎたら0 */
export function daysToDeadline(now = Date.now()): number {
  const end = Date.UTC(2026, 11, 31, 15);
  return Math.max(0, Math.ceil((end - now) / 86400000));
}
