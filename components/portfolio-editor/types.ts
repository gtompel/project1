import type { Dispatch, SetStateAction } from 'react';
import type { PortfolioOverrides } from '@/lib/portfolio-content';

export type EditorTabProps = {
  draft: PortfolioOverrides;
  setDraft: Dispatch<SetStateAction<PortfolioOverrides>>;
};
