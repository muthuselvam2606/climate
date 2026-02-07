'use server';
import { predictSystemStatus, type PredictSystemStatusInput } from "@/ai/flows/predict-system-status";

export async function getSystemStatusPrediction(input: PredictSystemStatusInput) {
    try {
        const result = await predictSystemStatus(input);
        return result;
    } catch (error) {
        console.error("AI prediction failed:", error);
        return {
            status: 'Warning',
            reason: 'Could not retrieve AI prediction. System monitoring may be impaired.'
        };
    }
}
