interface ICardCompProps {
    appearance?: "blue" | "green" | "pink" | "cyan" | "grey";
    textSize?: "base" | "large";
    text?: string;
    newsData?: string;
    badgeText?: string;
    footerStart?: React.ReactNode;
    children?: React.ReactNode;
}
export declare const CardComp: React.FC<ICardCompProps>;
export {};
