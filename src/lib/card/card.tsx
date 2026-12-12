import styled from "styled-components";
import { Badge } from "../badge";
import { ButtonLink } from "../button";


interface ICardProps {

   /**
    * Визуальное разделение новости
    */
    appearance?: "blue" | "green" | "pink" | "cyan" | "grey";

    
    /**
     * Меняет размер шрифта
     */
    textSize?: "base" | "large";

   /**
    * Используется для ввода текста
    */
    text?: string;

   /**
    * Дата новости, может быть календарной или отметкой сегодня
    */
    newsData?: string;

   
    /**
     * Классификатор новости
     */
    badgeText?: string;

   /**
    * Текст кнопки
    */
    buttonText?: string;

   /**
    * Используется для сложной композиции внутри карточки
    */
    children?: React.ReactNode;
}


const StyledCard = styled.div<ICardProps>`
    min-width: 400px;
    max-width: 640px;
    padding: ${props => props.theme.spacing.padding.s};
    display: inline-flex;
    flex-direction: column;
    justify-content: start;
    align-items: start;
    gap: ${props => props.theme.spacing.inner.grouped};
    border: 1px solid transparent;
    color: ${props => props.theme.colors.text.main};
    background-color: ${props => props.theme.colors.bg.neutral.section.calm};
    border-color: ${props => props.theme.colors.border.grey.calm.enabled};


    .card-content {
        display: flex;
        flex-direction: inherit;
        gap: inherit;
        width: 100%;

        .card-header {
            display: inherit;
            align-items: center;
            justify-content: space-between;
            flex-direction: row;

            .news-data {
                font-family: ${props => props.theme.typography.fontFamily.component};
                font-size: ${props => props.theme.typography.fontSize.component.base};
                line-height: ${props => props.theme.typography.lineHeight.component.base};
                font-weight: ${props => props.theme.typography.fontWeight.medium};
                
            }
        }

        .card-body {
            display: inherit;
            align-items: start;
            flex-direction: column;

            .card-body-text {
                
                font-family: ${props => props.theme.typography.fontFamily.component};

                ${props => props.textSize === "base" && `
                    font-size: ${props.theme.typography.fontSize.component.base};
                    line-height: ${props.theme.typography.lineHeight.component.base};
                    font-weight: ${props.theme.typography.fontWeight.regular};
                    
                    `}

                ${props => props.textSize === "large" && `
                    font-size: ${props.theme.typography.fontSize.heading.h4};
                    line-height: ${props.theme.typography.lineHeight.heading.h4};
                    font-weight: ${props.theme.typography.fontWeight.semiBold};
                    
                    `}
            }
        }
    }

    ${props => props.appearance && `
            color: ${props.theme.colors.text.inverted};
            background-color: ${props.theme.colors.bg[props.appearance].loud.enabled};
            border-color: ${props.theme.colors.border[props.appearance].bold.enabled};
        `}


`;


/**
 * Используется для отображения новостей
 */
export const Card:React.FC<ICardProps> = ({
    appearance, 
    textSize="base", 
    text="Подразделение ветроэнергетического дивизиона «Росатома» и «Кьези» подписали соглашение на приобретение «зеленых» сертификатов I-REC", 
    newsData="Сегодня",
    badgeText="Новости", 
    buttonText,
    children
}
) => {
    return <StyledCard appearance={appearance} textSize={textSize}  >
        <div className="card-content">
            <div className="card-header">
                <span className="news-data ">{newsData}</span>
                <Badge text={badgeText} appearance={appearance ? appearance : "grey"} />
            </div>
            <div className="card-body">
                <span className="card-body-text">{text}</span>
                {children ? 
                <div className="children">
                    {children}
                </div>
                :
                null
            
            }
                
            </div>
        </div>
        {buttonText ?
            <ButtonLink text={buttonText} appearance={appearance ? "inverted" : "primary"}/>
            :
            null
    }
        
    </StyledCard>
}