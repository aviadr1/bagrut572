/** A live value can contain math, dollar signs or other placeholders. Insert it
 * verbatim once. Neither the template nor interpolated data are executable. */
export function fillSim(template: string, ...values: (string | number)[]): string {
  return template.replace(/\[\[(\d+)\]\]/g, (_, key: string) => String(values[Number(key) - 1]));
}
