import styled from "styled-components";
import { Badge } from "../badge";


interface ICardCompProps {
    appearance?: "blue" | "green" | "pink" | "cyan" | "grey";
    textSize?: "base" | "large";
    text?: string;
    newsData?: string;
    badgeText?: string;
    footerStart?: React.ReactNode;
    children?: React.ReactNode;
}


const StyledCard = styled.div<ICardCompProps>`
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

    .footer-start {
        display: flex;
        flex-direction: row;
        justify-content: start;
        align-items: center;
        gap: ${props => props.theme.spacing.inner.related};
    }

    // APPEARANCE

    ${props => props.appearance && `
            color: ${props.theme.colors.text.inverted};
            background-color: ${props.theme.colors.bg[props.appearance].loud.enabled};
            border-color: ${props.theme.colors.border[props.appearance].bold.enabled};
        `}


`;

export const CardComp:React.FC<ICardCompProps> = ({
    appearance, 
    textSize="base", 
    text="Подразделение ветроэнергетического дивизиона «Росатома» и «Кьези» подписали соглашение на приобретение «зеленых» сертификатов I-REC", 
    newsData="Сегодня",
    badgeText="Новости", 
    footerStart,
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
       {footerStart ? <div className="footer-start">
        {footerStart}</div> 
            : 
            null
        }
        
    </StyledCard>
}