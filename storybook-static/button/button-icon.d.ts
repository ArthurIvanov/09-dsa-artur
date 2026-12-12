import { iconTypes } from '../icon';

interface IButtonIconProps {
    appearance?: "primary" | "secondary" | "inverted";
    size?: "small" | "base";
    disabled?: boolean;
    icon?: iconTypes;
}
export declare const ButtonIcon: React.FC<IButtonIconProps>;
export {};
