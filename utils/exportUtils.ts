/**
 * Escapes a single value for CSV format. If the value contains a comma, double quote, or newline,
 * it wraps the value in double quotes and escapes any existing double quotes.
 * @param value The value to escape.
 * @returns The escaped string.
 */
const escapeCsvValue = (value: any): string => {
  const stringValue = String(value == null ? '' : value);
  if (/[",\n]/.test(stringValue)) {
    return `"${stringValue.replace(/"/g, '""')}"`;
  }
  return stringValue;
};

/**
 * Converts an array of objects into a CSV string and triggers a download.
 * @param filename The name of the file to be downloaded (e.g., "report.csv").
 * @param headers An array of strings for the CSV header row.
 * @param data A 2D array of data, where each inner array represents a row.
 */
export const exportToCsv = (filename: string, headers: string[], data: any[][]): void => {
  const csvContent = [
    headers.map(escapeCsvValue).join(','),
    ...data.map(row => row.map(escapeCsvValue).join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  
  const link = document.createElement('a');
  if (link.download !== undefined) { // Feature detection
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
};
