// Small keyboard tip shown at the top of the page
export default function Accessibility() {
    return (
        <aside className="tip" aria-label="Keyboard tip">
            {/* Emoji is decoration, so aria-hidden stops screen readers reading "light bulb" */}
            <span className="tip-icon" aria-hidden="true">💡</span>

            <p>
                 Press <kbd>Tab</kbd> to move forward,{' '}
                <kbd>Shift</kbd> + <kbd>Tab</kbd> to go back, and <kbd>Enter</kbd> to open a Pokémon.
            </p>
        </aside>
    )
}
