/** Where a page's share picture is: /modules/field has /share/modules-field.jpg. */
export const sharePicture = (path: string) => `/share/${path.slice(1).replaceAll('/', '-')}.jpg`;
