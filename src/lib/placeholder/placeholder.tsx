import { FC } from "react";
import styled from "styled-components";

export interface PlaceholderProps {
	/**
	 * Текстовое поля для ввода пользователем
	 */
	text?: string;
}

const StyledPlaceholder = styled.div<PlaceholderProps>`
	color: ${props => props.theme.colors.text.main};
	padding: 16px 32px;
	background: ${props => props.theme.colors.bg.neutral.section.calm}
`

/**
 * Тестовый компонент заглушка
 */
export const Placeholder: FC<PlaceholderProps> = ({ text = "Привет" }) => {
	return <StyledPlaceholder>{text}</StyledPlaceholder>;
};
