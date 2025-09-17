import { useEffect, useRef, useState, useCallback } from 'react';

export type AnimationType = 
  | 'fadeInUp' 
  | 'fadeInDown' 
  | 'fadeInLeft' 
  | 'fadeInRight' 
  | 'fadeIn' 
  | 'slideInUp' 
  | 'slideInLeft' 
  | 'slideInRight' 
  | 'zoomIn' 
  | 'rotateIn' 
  | 'bounceIn';

interface ScrollAnimationOptions {
  delay?: number;
  duration?: number;
  threshold?: number;
  rootMargin?: string;
  animationType?: AnimationType;
  triggerOnce?: boolean;
}

const getAnimationClasses = (animationType: AnimationType, isVisible: boolean) => {
  const baseClasses = 'transition-all ease-out';
  
  switch (animationType) {
    case 'fadeInUp':
      return isVisible 
        ? `${baseClasses} opacity-100 translate-y-0` 
        : `${baseClasses} opacity-0 translate-y-12`;
    case 'fadeInDown':
      return isVisible 
        ? `${baseClasses} opacity-100 translate-y-0` 
        : `${baseClasses} opacity-0 -translate-y-12`;
    case 'fadeInLeft':
      return isVisible 
        ? `${baseClasses} opacity-100 translate-x-0` 
        : `${baseClasses} opacity-0 -translate-x-12`;
    case 'fadeInRight':
      return isVisible 
        ? `${baseClasses} opacity-100 translate-x-0` 
        : `${baseClasses} opacity-0 translate-x-12`;
    case 'fadeIn':
      return isVisible 
        ? `${baseClasses} opacity-100` 
        : `${baseClasses} opacity-0`;
    case 'slideInUp':
      return isVisible 
        ? `${baseClasses} translate-y-0` 
        : `${baseClasses} translate-y-16`;
    case 'slideInLeft':
      return isVisible 
        ? `${baseClasses} translate-x-0` 
        : `${baseClasses} -translate-x-16`;
    case 'slideInRight':
      return isVisible 
        ? `${baseClasses} translate-x-0` 
        : `${baseClasses} translate-x-16`;
    case 'zoomIn':
      return isVisible 
        ? `${baseClasses} opacity-100 scale-100` 
        : `${baseClasses} opacity-0 scale-75`;
    case 'rotateIn':
      return isVisible 
        ? `${baseClasses} opacity-100 rotate-0` 
        : `${baseClasses} opacity-0 -rotate-12`;
    case 'bounceIn':
      return isVisible 
        ? `${baseClasses} opacity-100 scale-100` 
        : `${baseClasses} opacity-0 scale-50`;
    default:
      return isVisible 
        ? `${baseClasses} opacity-100 translate-y-0` 
        : `${baseClasses} opacity-0 translate-y-12`;
  }
};

export const useScrollAnimation = <T extends HTMLElement>(
  options: ScrollAnimationOptions = {}
) => {
  const {
    delay = 0,
    duration = 700,
    threshold = 0.1,
    rootMargin = '0px 0px -50px 0px',
    animationType = 'fadeInUp',
    triggerOnce = true
  } = options;

  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);

  const handleIntersection = useCallback(
    ([entry]: IntersectionObserverEntry[]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        if (triggerOnce) {
          setHasTriggered(true);
        }
      } else if (!triggerOnce && hasTriggered) {
        setIsVisible(false);
      }
    },
    [triggerOnce, hasTriggered]
  );

  useEffect(() => {
    const observer = new IntersectionObserver(handleIntersection, {
      root: null,
      rootMargin,
      threshold,
    });

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [handleIntersection, rootMargin, threshold]);

  const animationClasses = getAnimationClasses(animationType, isVisible);

  const style = {
    transitionDuration: `${duration}ms`,
    transitionDelay: isVisible ? `${delay}ms` : '0ms',
  };

  return { 
    ref, 
    animationClasses, 
    style, 
    isVisible,
    setIsVisible: triggerOnce ? undefined : setIsVisible
  };
};

// Hook for staggered animations
export const useStaggeredAnimation = <T extends HTMLElement>(
  count: number,
  options: ScrollAnimationOptions = {}
) => {
  const { delay = 0, ...restOptions } = options;
  const staggerDelay = 150; // Base stagger delay in ms

  return Array.from({ length: count }, (_, index) => 
    useScrollAnimation<T>({
      ...restOptions,
      delay: delay + (index * staggerDelay)
    })
  );
};

// Hook for sequential animations
export const useSequentialAnimation = <T extends HTMLElement>(
  animations: Array<{ options: ScrollAnimationOptions; element?: string }>
) => {
  return animations.map(({ options }) => useScrollAnimation<T>(options));
};
