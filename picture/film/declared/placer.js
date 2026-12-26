/* The placer the declared scenes ask of the layout: the constraint solver, unless the page names another
 * (`window.__placer`), as the trial's comparison of the two placers did. */
export const placer = () => (typeof window !== "undefined" && window.__placer) || "kiwi";
