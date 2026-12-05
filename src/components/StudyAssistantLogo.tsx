import React from 'react';

interface StudyAssistantLogoMarkProps {
  className?: string;
  title?: string;
}

/**
 * StudyAssistant 书本与新芽标志。
 *
 * 使用单色遮罩让细密树冠、莫比乌斯环和根系在不同主题下自动继承
 * 当前文字颜色，同时保留高分辨率母版的自然轮廓。
 */
export const StudyAssistantLogoMark: React.FC<StudyAssistantLogoMarkProps> = ({ className, title }) => (
  <span
    className={['studyassistant-logo-mark', className].filter(Boolean).join(' ')}
    role={title ? 'img' : undefined}
    aria-label={title}
    aria-hidden={title ? undefined : true}
  />
);
