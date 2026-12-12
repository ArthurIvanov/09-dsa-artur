import { FC } from '../../../node_modules/react';

interface ISpinnerProps {
    size: "base" | "small";
    appearance?: "inverted" | "secondary" | "primary" | "leadOnDark" | "leadOnLight" | "leadInverted";
    className?: string;
}
export declare const Spinner: FC<ISpinnerProps>;
export {};
