/** Logs disabled/enabled based on selectedOptions's length
 *
 * @param {HTMLSelectElement} select_elem
 * @param {string} [identifier]
 */
export const log_is_select_enabled = (select_elem, identifier) => {
    console.info(`${identifier ?? `[${select_elem}]: `} ${select_elem.selectedOptions.length > 0 ? "enabled" : "disabled"}`);
};
