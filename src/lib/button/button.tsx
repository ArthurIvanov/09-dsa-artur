import styled from "styled-components"
import { Icon } from "../icon";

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

const StyledButton = styled.button<IButtonProps>`
    display: inline-flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: ${props => props.theme.spacing.inner.close};
    transition: all 0.3s;
    cursor: pointer;
    font-family: ${props => props.theme.typography.fontFamily.component};
    font-weight: 500;
    border: none;
    &:focus {
        box-shadow: ${props => props.theme.focus};   
    }

    ${props => props.appearance === "primary" &&`
        box-shadow: inset 0 0 1px ${props.theme.colors.transparent};
        color: ${props.theme.colors.text.inverted};
        
        &:enabled {
            background-color: ${props.theme.colors.bg.lead.loud.enabled};   
        }

         &:hover {
            background-color: ${props.theme.colors.bg.lead.loud.hover};   
        }

         &:active {
            background-color: ${props.theme.colors.bg.lead.loud.active};   
        }
        
        `}


    ${props => props.appearance === "secondary" &&`
        background-color: ${props.theme.colors.transparent}};
        
        &:enabled {
            color: ${props.theme.colors.link.loud.enabled};   
            box-shadow: inset 0 0 0 1px ${props.theme.colors.border.lead.loud.enabled};   
        };

         &:hover {
            color: ${props.theme.colors.link.loud.hover};   
             box-shadow: inset 0 0 0 1px ${props.theme.colors.border.lead.loud.hover}; 
        };

         &:active {
            color: ${props.theme.colors.link.loud.active};   
            box-shadow: inset 0 0 0 1px ${props.theme.colors.border.lead.loud.active}; 
        };

        `}


    ${props => props.appearance === "onDark" &&`
        background-color: ${props.theme.colors.transparent};
        
        &:enabled {
            color: ${props.theme.colors.link.onDark.enabled};   
            box-shadow: inset 0 0 0 1px ${props.theme.colors.border.lead.onDark.enabled};   
        };

         &:hover {
            color: ${props.theme.colors.link.onDark.hover};   
             box-shadow: inset 0 0 0 1px ${props.theme.colors.border.lead.onDark.hover}; 
        };

         &:active {
            color: ${props.theme.colors.link.onDark.active};   
            box-shadow: inset 0 0 0 1px ${props.theme.colors.border.lead.onDark.active}; 
        };

        `}


    ${props => props.appearance === "onLight" &&`
         background-color: ${props.theme.colors.transparent};
        
        &:enabled {
            color: ${props.theme.colors.link.onLight.enabled};   
            box-shadow: inset 0 0 0 1px ${props.theme.colors.border.lead.onLight.enabled};   
        };

         &:hover {
            color: ${props.theme.colors.link.onLight.hover};   
             box-shadow: inset 0 0 0 1px ${props.theme.colors.border.lead.onLight.hover}; 
        };

         &:active {
            color: ${props.theme.colors.link.onLight.active};   
            box-shadow: inset 0 0 0 1px ${props.theme.colors.border.lead.onLight.active}; 
        };

        `}

    ${props => props.size === "base" && `
        padding: ${props.theme.spacing.padding.xs} ${props.theme.spacing.padding.m};
        font-size: ${props.theme.typography.fontSize.component.base};
        line-height: ${props.theme.typography.lineHeight.component.base};
        `}

    ${props => props.size === "small" && `
        padding: ${props.theme.spacing.padding.xs} ${props.theme.spacing.padding.m};
        font-size: ${props.theme.typography.fontSize.component.small};
        line-height: ${props.theme.typography.lineHeight.component.small};
        `}

    ${props => props.disabled && `
        &:disabled {
            cursor: not-allowed;
            background-color: ${props.theme.colors.bg.disabled};
            color: ${props.theme.colors.text.disabled};
            box-shadow: none;
    
        }
 
        `}


`

/**
 * Используется как первичный призыв к действию. Может быть использована несколько раз на странице но, в рамках одного контекста
 */
export const Button: React.FC<IButtonProps> = ({
    text="Hello developer", 
    appearance="secondary", 
    size="base", 
    iconAfter, 
    iconBefore, 
    disabled}) => {
    return (
        <StyledButton 
        appearance={appearance} 
        size={size} iconAfter={iconAfter} 
        iconBefore={iconBefore} 
        disabled={disabled}> 
        {iconBefore ? <Icon iconName={iconBefore}  size={size === "base" ? 20 : 16} /> : null}
        {text}
        {iconAfter ? <Icon iconName={iconAfter} size={size === "small" ? 16 : 20} /> : null}
        </StyledButton>
    )
}