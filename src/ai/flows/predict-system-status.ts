'use server';

/**
 * @fileOverview A system status prediction AI agent.
 *
 * - predictSystemStatus - A function that handles the system status prediction process.
 * - PredictSystemStatusInput - The input type for the predictSystemStatus function.
 * - PredictSystemStatusOutput - The return type for the predictSystemStatus function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictSystemStatusInputSchema = z.object({
  solarGeneration: z.number().describe('Live solar generation in kW.'),
  windGeneration: z.number().describe('Live wind generation in kW.'),
  batteryVoltage: z.number().describe('Battery voltage.'),
  batteryCurrent: z.number().describe('Battery current.'),
  batteryTemperature: z.number().describe('Battery temperature in Celsius.'),
  batterySoC: z.number().describe('Battery State of Charge (%).'),
  loadConsumption: z.number().describe('Load consumption in kW.'),
});
export type PredictSystemStatusInput = z.infer<typeof PredictSystemStatusInputSchema>;

const PredictSystemStatusOutputSchema = z.object({
  status: z
    .enum(['Normal', 'Warning', 'Critical'])
    .describe('The predicted system status.'),
  reason: z.string().describe('The reason for the predicted system status.'),
});
export type PredictSystemStatusOutput = z.infer<typeof PredictSystemStatusOutputSchema>;

export async function predictSystemStatus(
  input: PredictSystemStatusInput
): Promise<PredictSystemStatusOutput> {
  return predictSystemStatusFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictSystemStatusPrompt',
  input: {schema: PredictSystemStatusInputSchema},
  output: {schema: PredictSystemStatusOutputSchema},
  prompt: `You are an expert in predicting the status of a rural microgrid.

  Based on the following sensor readings, predict the system status (Normal, Warning, or Critical) and provide a brief reason for your prediction.

  Solar Generation: {{solarGeneration}} kW
  Wind Generation: {{windGeneration}} kW
  Battery Voltage: {{batteryVoltage}}
  Battery Current: {{batteryCurrent}}
  Battery Temperature: {{batteryTemperature}} Celsius
  Battery SoC: {{batterySoC}}%
  Load Consumption: {{loadConsumption}} kW
  
  Consider the following factors when determining the system status:
  - Battery SoC: Below 20% is critical, below 50% is warning.
  - Battery Temperature: Above 45C is warning, above 55C is critical.
  - Load Consumption: High load consumption with low battery SoC can lead to a critical status.
  - Solar/Wind Generation: Low generation compared to load can lead to a warning or critical status.

  Return your prediction in the following format:
  {
    "status": "<Normal|Warning|Critical>",
    "reason": "<brief explanation>"
  }`,
});

const predictSystemStatusFlow = ai.defineFlow(
  {
    name: 'predictSystemStatusFlow',
    inputSchema: PredictSystemStatusInputSchema,
    outputSchema: PredictSystemStatusOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
