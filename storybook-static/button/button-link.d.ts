import { iconTypes } from '../icon';

export interface IButtonLinkProps {
    appearance?: "primary" | "inverted";
    disabled?: boolean;
    iconBefore?: iconTypes;
    iconAfter?: iconTypes;
    text?: string;
}
export declare const ButtonLink: React.FC<IButtonLinkProps>;
