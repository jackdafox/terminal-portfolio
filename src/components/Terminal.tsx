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
