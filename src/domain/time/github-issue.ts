export type GithubIssueRef = { repository: string; number: number };

const NUMBER = /^[1-9]\d*$/;
const FULL =
  /^([A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\/[A-Za-z0-9._-]+)#([1-9]\d*)$/;

/**
 * TIM-08: an issue is a number (uses the project's default repository) or
 * `owner/repository#number`. Anything else is refused (null).
 */
export function parseGithubIssue(
  text: string,
  defaultRepository: string | null,
): GithubIssueRef | null {
  const value = text.trim();
  if (NUMBER.test(value)) {
    return defaultRepository
      ? { repository: defaultRepository, number: Number(value) }
      : null;
  }
  const match = FULL.exec(value);
  return match ? { repository: match[1], number: Number(match[2]) } : null;
}
