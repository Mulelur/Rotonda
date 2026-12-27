/**
 * "RM" monogram drawn on a 64-unit pixel grid (9 × 4 cells).
 */
export const SITE_MARK_VIEWBOX = "0 0 576 256";

export const SITE_MARK_PATH =
  "M0 0h64v256H0zM64 0h128v64H64zM128 64h64v64h-64zM64 128h64v64H64zM128 192h64v64h-64zM256 0h64v256h-64zM512 0h64v256h-64zM320 64h64v64h-64zM448 64h64v64h-64zM384 128h64v64h-64z";

export function SiteMark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox={SITE_MARK_VIEWBOX}
      {...props}
    >
      <path fill="currentColor" d={SITE_MARK_PATH} />
    </svg>
  );
}

export function getMarkSVG(color: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="${SITE_MARK_VIEWBOX}"><path fill="${color}" d="${SITE_MARK_PATH}"/></svg>`;
}
