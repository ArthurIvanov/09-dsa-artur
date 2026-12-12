interface IBadgeProps {
    /**
     * Наполнение текстом (обязательное поле)
     */
    text: string;
    /**
     * Размер компонента
     */
    size?: "base" | "small";
    /**
     * Визуальный вес компонента
     */
    appearance?: "blue" | "cyan" | "green" | "pink" | "grey";
    /**
     * Переключает компонент в менее акцентный вид
     */
    outlined?: boolean;
}
/**
 * Информативное отображение элемента
 */
export declare const Badge: React.FC<IBadgeProps>;
export {};
