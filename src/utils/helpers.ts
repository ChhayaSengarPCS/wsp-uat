
export function readJsonFile<T>(filePath: string): T {
    const fs = require('fs');
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data) as T;
}

export function formatString(str: string): string {
    return str.trim().toLowerCase();
}


