
import React from 'react';

const Icon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  />
);

export const HistoryIcon: React.FC = () => (
  <Icon>
    <path d="M3 3v5h5" />
    <path d="M3.05 13A9 9 0 1 0 6 5.3L3 8" />
  </Icon>
);

export const SettingsIcon: React.FC = () => (
  <Icon>
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 2l-.15.08a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1 0-2l.15-.08a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </Icon>
);

export const CloseIcon: React.FC = () => (
    <Icon>
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </Icon>
);

export const TrashIcon: React.FC = () => (
  <Icon>
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    <line x1="10" y1="11" x2="10" y2="17"></line>
    <line x1="14" y1="11" x2="14" y2="17"></line>
  </Icon>
);

export const BrainCircuitIcon: React.FC = () => (
    <Icon>
        <path d="M12 5a3 3 0 1 0-5.993.134" />
        <path d="M12 5a3 3 0 0 0 5.993.134" />
        <path d="M12 19a3 3 0 1 1 .134-5.993" />
        <path d="M12 19a3 3 0 0 1-.134-5.993" />
        <path d="M17.5 14a3 3 0 1 1-5.993-.134" />
        <path d="M17.5 14a3 3 0 0 0 5.993-.134" />
        <path d="M6.5 14a3 3 0 1 0 .134 5.993" />
        <path d="M6.5 14a3 3 0 0 1-.134 5.993" />
        <path d="M12 12a3 3 0 1 0-5.993.134" />
        <path d="M12 12a3 3 0 0 0 5.993.134" />
        <path d="M14.5 9.5a3 3 0 1 0-5.993.134" />
        <path d="M14.5 9.5a3 3 0 0 0 5.993.134" />
        <path d="M9.5 9.5a3 3 0 1 1 .134-5.993" />
        <path d="M9.5 9.5a3 3 0 0 1-.134-5.993" />
    </Icon>
);
export const SigmaIcon: React.FC = () => (
    <Icon>
        <path d="M4 7V4h16v3" />
        <path d="M4 17v3h16v-3" />
        <path d="M20 7l-8 5-8-5" />
    </Icon>
);
export const RulerIcon: React.FC = () => (
    <Icon>
        <path d="m21.3 21.3-1.4-1.4" />
        <path d="m3.4 3.4 1.4 1.4" />
        <path d="M3 21h18" />
        <path d="M12 18v3" />
        <path d="M8 18v3" />
        <path d="M16 18v3" />
        <path d="M14 12V8" />
        <path d="M10 12V8" />
        <path d="m21.3 3.4-1.4 1.4" />
        <path d="m3.4 21.3 1.4-1.4" />
    </Icon>
);
export const ArrowRightIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon {...props}>
        <line x1="5" y1="12" x2="19" y2="12"></line>
        <polyline points="12 5 19 12 12 19"></polyline>
    </Icon>
);

export const LoaderIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon className="animate-spin" {...props}>
        <line x1="12" y1="2" x2="12" y2="6"></line>
        <line x1="12" y1="18" x2="12" y2="22"></line>
        <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
        <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
        <line x1="2" y1="12" x2="6" y2="12"></line>
        <line x1="18" y1="12" x2="22" y2="12"></line>
        <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
        <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
    </Icon>
);
