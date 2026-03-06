import { Component, onMount, onCleanup } from 'solid-js';
import { Terminal as XTerm } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css';
import { printWelcome, prompt, executeCommand, themes } from '../utils/terminal';

const Terminal: Component = () => {
    let terminalRef!: HTMLDivElement;
    let term: XTerm;
    let fitAddon: FitAddon;

    onMount(() => {
        const getFontSize = () => window.innerWidth < 768 ? 13 : 15;

        // initialize body with default theme background
        document.body.style.backgroundColor = themes.default.background;

        term = new XTerm({
            cursorBlink: true,
            theme: themes.default,
            fontFamily: '"Fira Code", "Consolas", monospace',
            fontSize: getFontSize(),
            lineHeight: 1.2,
            convertEol: true
        });

        fitAddon = new FitAddon();
        term.loadAddon(fitAddon);

        term.open(terminalRef);

        // Wait a frame before fitting to ensure DOM is ready
        setTimeout(() => fitAddon.fit(), 0);

        printWelcome(term);
        prompt(term);

        let currentInput = '';
        let commandHistory: string[] = [];
        let historyIndex = 0;

        term.onKey(({ key, domEvent }) => {
            const isArrowKey = domEvent.key === 'ArrowUp' || domEvent.key === 'ArrowDown' || domEvent.key === 'ArrowLeft' || domEvent.key === 'ArrowRight';
            const printable = !domEvent.altKey && !domEvent.ctrlKey && !domEvent.metaKey && key.length === 1 && !isArrowKey;

            if (domEvent.key === 'Enter') {
                term.writeln('');
                const trimmedInput = currentInput.trim();
                if (trimmedInput) {
                    commandHistory.push(trimmedInput);
                }
                historyIndex = commandHistory.length;

                executeCommand(term, trimmedInput);
                currentInput = '';
                prompt(term);
                term.scrollToBottom();
            } else if (domEvent.key === 'ArrowUp') {
                if (historyIndex > 0) {
                    historyIndex--;
                    // Clear current input from terminal
                    for (let i = 0; i < currentInput.length; i++) {
                        term.write('\b \b');
                    }
                    currentInput = commandHistory[historyIndex];
                    term.write(currentInput);
                }
            } else if (domEvent.key === 'ArrowDown') {
                if (historyIndex < commandHistory.length) {
                    historyIndex++;
                    // Clear current input from terminal
                    for (let i = 0; i < currentInput.length; i++) {
                        term.write('\b \b');
                    }
                    if (historyIndex === commandHistory.length) {
                        currentInput = '';
                    } else {
                        currentInput = commandHistory[historyIndex];
                        term.write(currentInput);
                    }
                }
            } else if (domEvent.key === 'Backspace') {
                if (currentInput.length > 0) {
                    currentInput = currentInput.slice(0, -1);
                    term.write('\b \b');
                }
            } else if (domEvent.key === 'c' && domEvent.ctrlKey) {
                term.writeln('^C');
                currentInput = '';
                historyIndex = commandHistory.length;
                prompt(term);
                term.scrollToBottom();
            } else if (domEvent.key === 'l' && domEvent.ctrlKey) {
                term.clear();
                currentInput = '';
                printWelcome(term);
                prompt(term);
                term.scrollToBottom();
            } else if (printable) {
                currentInput += key;
                term.write(key);
                term.scrollToBottom();
            }
        });

        const handleResize = () => {
            if (term && fitAddon) {
                const newFontSize = getFontSize();
                if (term.options.fontSize !== newFontSize) {
                    term.options.fontSize = newFontSize;
                }
                fitAddon.fit();
            }
        };

        window.addEventListener('resize', handleResize);

        onCleanup(() => {
            window.removeEventListener('resize', handleResize);
            term.dispose();
        });
    });

    return (
        <div style={{
            width: '100%',
            height: '100%',
            padding: '10px 20px',
            "box-sizing": 'border-box',
            display: 'flex'
        }}>
            <div
                ref={terminalRef}
                style={{
                    flex: 1,
                    overflow: 'hidden'
                }}
            />
        </div>
    );
};

export default Terminal;
