import { Button } from "./button";

export default {
    title: "Компоненты/Button",
    component: Button,
    parameters: {
        layout: "centered",
        status: {
            type: "beta", // 'beta' | 'stable' | 'deprecated' | 'releaseCandidate'
        },
        	tags: ["autodocs"],
    },
    tags: ["autodocs"]

};

export const Primary = {
    args: {
        appearance: "primary",
        text: "Привет дружище!",
        iconBefore: "user",
    },
};

export const Secondary = {
    args: {
        appearance: "secondary",
        text: "Привет дружище!",
    },
};




export const SizeLarge = {
    args: {
        appearance: "secondary",
        text: "Привет дружище!",
        size: "small"
    },
};
