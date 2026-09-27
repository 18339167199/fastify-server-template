export function safeJson(text: string) {
    try {
        return JSON.parse(text);
    } catch {
        return null;
    }
}