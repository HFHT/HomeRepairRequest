// After the page re-renders with error highlighting, bring the first flagged field into view.
// Flag a field's container with data-error="true".
export const scrollToFirstError = () => {
    setTimeout(() => {
        document.querySelector('[data-error="true"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 50)
}
