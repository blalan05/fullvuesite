import content from '#lib/server/content/pages/company.ts';
import { pageData } from '#lib/server/page-data.ts';

export const load = () => pageData(content);
