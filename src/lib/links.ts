/**
 * The attributes of a link to material. A PDF, a notebook or an archive of this
 * site is downloaded; everything else opens in a new tab. Browsers ignore
 * `download` on another site's address, and a Colab address also ends in
 * .ipynb, so absolute addresses never count as files.
 */
export function linkProps(url: string) {
  const isFile = !/^[a-z][a-z0-9+.-]*:/i.test(url) && /\.(pdf|ipynb|zip)$/i.test(url);
  return {
    href: url,
    target: '_blank',
    rel: 'noopener noreferrer',
    ...(isFile ? { download: '' } : {}),
    isFile,
  };
}
