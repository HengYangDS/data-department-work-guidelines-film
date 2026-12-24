/* The placer the declared scenes ask of the layout: Yoga, unless the page names another (`window.__placer`), as the
 * trial's comparison of the two placers does. */
export const placer = () => (typeof window !== "undefined" && window.__placer) || "yoga";
