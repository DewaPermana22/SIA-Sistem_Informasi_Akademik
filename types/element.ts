export type FloatingElementProps = {
  element: {
    position: string;
    size: string;
    gradient: string;
    blur: string;
    animation: string;
    delay: string;
    pulse?: boolean;
  };
};

export type Feature = {
  icon: string;
  emoji: string;
  title: string;
  desc: string;
  gradient: string;
};

export type FeatureItemProps = {
  feature: Feature;
  isMobile?: boolean;
};
