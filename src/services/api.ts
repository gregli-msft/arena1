import { ComparisonResult } from '../types';

const AZURE_FUNCTION_URL = import.meta.env.VITE_AZURE_FUNCTION_URL || 
  'https://your-function-app.azurewebsites.net/api/submitComparison';

export async function submitComparisonResult(result: ComparisonResult): Promise<void> {
  try {
    const response = await fetch(AZURE_FUNCTION_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(result),
    });

    if (!response.ok) {
      throw new Error(`Failed to submit comparison: ${response.statusText}`);
    }

    const data = await response.json();
    console.log('Comparison submitted successfully:', data);
  } catch (error) {
    console.error('Error submitting comparison:', error);
    throw error;
  }
}

export async function loadComparisons() {
  try {
    const response = await fetch('/comparisons.json');
    if (!response.ok) {
      throw new Error(`Failed to load comparisons: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error loading comparisons:', error);
    throw error;
  }
}
