export interface IButtonProps {
    /**
     *  Визуальное разделение новости
     */
    appearance?: 'primary' | 'secondary' | 'onDark' | 'onLight' | 'inverted';
    /**
     * Размер компонента
     */
    size?: 'base' | 'small';
    /**
     * Делает кнопку недоступной для взаимодействия
     */
    loading?: boolean;
    /**
     * Отображает процесс выполнения вызванный нажатием
     */
    disabled?: boolean;
    /**
     * Отображает иконку до текста
     */
    iconBefore?: string;
    /**
     * Отображает иконку после текста
     */
    iconAfter?: string;
    /**
     * Наполнение текстом
     */
    text?: string;
}
/**
 * Используется как первичный призыв к действию. Может быть использована несколько раз на странице но, в рамках одного контекста
 */
export declare const Button: React.FC<IButtonProps>;
