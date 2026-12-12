import { Card } from "./card";

export default {
    title: 'Компоненты/Card',
    component: Card,
    parameters: {
        status: {
            type: "stable", // 'beta' | 'stable' | 'deprecated' | 'releaseCandidate'
        },
        tags: ["autodocs"],
    },
};


export const TextSize = {
        args: {
        appearance: "blue",
        text: "Привет дружище!",
        textSize: "large"
    },
}

export const Green = {
    args: {
        appearance: "green",
        text: "Привет дружище!",
    },
};