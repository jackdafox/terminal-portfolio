import { Component, onMount, onCleanup } from 'solid-js';
import { Terminal as XTerm } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css';
import { printWelcome, prompt, executeCommand } from '../utils/terminal';

const Terminal: Component = () => {
    let terminalRef!: HTMLDivElement;
    let term: XTerm;
    let fitAddon: FitAddon;

    onMount(() => {
        const getFontSize = () => window.innerWidth < 768 ? 13 : 15;

        term = new XTerm({
            cursorBlink: true,
            theme: {
                background: '#121212',
                foreground: '#e5e5e5',
                cursor: '#e5e5e5',
            },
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

        term.onKey(({ key, domEvent }) => {
            const printable = !domEvent.altKey && !domEvent.ctrlKey && !domEvent.metaKey && key.length === 1;

            if (domEvent.key === 'Enter') {
                term.writeln('');
                executeCommand(term, currentInput.trim());
                currentInput = '';
                prompt(term);
                term.scrollToBottom();
            } else if (domEvent.key === 'Backspace') {
                if (currentInput.length > 0) {
                    currentInput = currentInput.slice(0, -1);
                    term.write('\b \b');
                }
            } else if (domEvent.key === 'c' && domEvent.ctrlKey) {
                term.writeln('^C');
                currentInput = '';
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
            "background-color": "#121212",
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
