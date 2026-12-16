// API endpoint
export const API_ENDPOINT = process.env.NEXT_PUBLIC_API_URL || 'https://localhost:5001/v1/';

export const PAGE_TITLE_SUFFIX = process.env.NODE_ENV === 'production' ? '' : ' - development';
