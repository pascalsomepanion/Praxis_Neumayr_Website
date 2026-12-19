export declare const STORY_TARGETS: Record<string, number>;
export interface StoryHandle { scrollTo(id: string): boolean; stop(): void }
export declare function startStory(root: HTMLElement, onSection?: (id: string) => void): StoryHandle;
