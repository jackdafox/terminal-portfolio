import { Component, onMount, onCleanup } from 'solid-js';
import { Terminal as XTerm } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css';

const Terminal: Component = () => {
    let terminalRef!: HTMLDivElement;
    let term: XTerm;
    let fitAddon: FitAddon;

    onMount(() => {
        term = new XTerm({
            cursorBlink: true,
            theme: {
                background: '#1e1e1e',
            },
            fontFamily: '"Fira Code", "Consolas", monospace',
        });

        fitAddon = new FitAddon();
        term.loadAddon(fitAddon);

        term.open(terminalRef);
        fitAddon.fit();

        term.writeln('Welcome to my interactive portfolio.');
        term.writeln('Type "help" for a list of available commands.');
        term.write('\r\nuser@portfolio:~$ ');

        let currentInput = '';

        term.onKey(({ key, domEvent }) => {
            const printable = !domEvent.altKey && !domEvent.ctrlKey && !domEvent.metaKey;

            if (domEvent.keyCode === 13) {
                // Enter key
                term.write('\r\n');
                processCommand(currentInput.trim());
                currentInput = '';
                term.write('user@portfolio:~$ ');
            } else if (domEvent.keyCode === 8) {
                // Backspace key
                if (currentInput.length > 0) {
                    currentInput = currentInput.slice(0, -1);
                    term.write('\b \b');
                }
            } else if (printable) {
                currentInput += key;
                term.write(key);
            }
        });

        const processCommand = (command: string) => {
            if (!command) return;

            switch (command.toLowerCase()) {
                case 'help':
                    term.writeln('Available commands:');
                    term.writeln('  help    - Show this message');
                    term.writeln('  clear   - Clear the terminal screen');
                    term.writeln('  whoami  - Display current user');
                    term.writeln('  cv      - View my curriculum vitae');
                    break;
                case 'clear':
                    term.clear();
                    break;
                case 'whoami':
                    term.writeln('guest');
                    break;
                case 'cv':
                    term.writeln('Redirecting to CV...');
                    // Provide a simulated delay or instant redirection depending on user preference
                    setTimeout(() => {
                        window.open('https://example.com/cv.pdf', '_blank'); // Replace with actual mechanism later if needed
                    }, 500);
                    break;
                default:
                    term.writeln(`command not found: ${command}`);
            }
        };

        const handleResize = () => {
            fitAddon.fit();
        };
        window.addEventListener('resize', handleResize);

        onCleanup(() => {
            window.removeEventListener('resize', handleResize);
            term.dispose();
        });
    });

    return (
        <div
            ref={terminalRef}
            style={{ width: '100%', height: '100%', overflow: 'hidden' }}
        />
    );
};

export default Terminal;
