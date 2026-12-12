export interface SocialMediaConfig {
  name: string;
  icon: string;
  width: number;
  height: number;
}

export const socialMedia = {
  linkedin: {
    name: "LinkedIn",
    icon: "i-simple-icons-linkedin",
    width: 1200,
    height: 627,
  },

  linkedinCover: {
    name: "LinkedIn Cover",
    icon: "i-simple-icons-linkedin",
    width: 1584,
    height: 396,
  },

  x: {
    name: "X",
    icon: "i-simple-icons-x",
    width: 1600,
    height: 900,
  },

  xCover: {
    name: "X Cover",
    icon: "i-simple-icons-x",
    width: 1500,
    height: 500,
  },
} as const satisfies Record<string, SocialMediaConfig>;

export type SocialNetwork = keyof typeof socialMedia;
