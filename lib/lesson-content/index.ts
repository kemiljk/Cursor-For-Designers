import { lesson1Content } from "./lesson-1";
import { lesson2Content } from "./lesson-2";
import { lesson3Content } from "./lesson-3";
import { lesson4Content } from "./lesson-4";
import { lesson5Content } from "./lesson-5";
import { lesson6Content } from "./lesson-6";
import { lesson7Content } from "./lesson-7";
import { lesson8Content } from "./lesson-8";
import { lesson9Content } from "./lesson-9";
import { lesson10Content } from "./lesson-10";

export const lessonContents: Record<
  string,
  {
    tocItems: Array<{ id: string; text: string; level: number }>;
    content: React.ReactNode;
  }
> = {
  "1-what-is-cursor": lesson1Content,
  "2-installation": lesson2Content,
  "3-interface-tour": lesson3Content,
  "4-files-and-folders": lesson4Content,
  "5-terminal-basics": lesson5Content,
  "6-your-first-project": lesson6Content,
  "7-talking-to-cursor": lesson7Content,
  "8-packages-and-dependencies": lesson8Content,
  "9-building-components": lesson9Content,
  "10-deploying": lesson10Content,
};

export function getLessonContent(slug: string) {
  return lessonContents[slug];
}
