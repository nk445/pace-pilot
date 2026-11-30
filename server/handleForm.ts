import { basename } from "path";

export async function handleForm(
    data: {
        base: number,
        target: number,
        weeks: number
    }
) {
    return {
        message: `inputs received. base: ${data.base} target: ${data.target}, weeks: ${data.weeks}`
    };
}