import { Component, onMount, onCleanup } from 'solid-js';
import { Terminal as XTerm } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css';

const Terminal: Component = () => {
    let terminalRef!: HTMLDivElement;
    let term: XTerm;
    let fitAddon: FitAddon;

    const CV_LINK = "https://g8p7b7sjok.ufs.sh/f/Zqh06b1WVmYEZatcX3F1WVmYEdxSTCuwzgK7Br4oJXvyG5hi";

    onMount(() => {
        term = new XTerm({
            cursorBlink: true,
            theme: {
                background: '#121212',
                foreground: '#e5e5e5',
                cursor: '#e5e5e5',
            },
            fontFamily: '"Fira Code", "Consolas", monospace',
            fontSize: 15,
            lineHeight: 1.2
        });

        fitAddon = new FitAddon();
        term.loadAddon(fitAddon);

        term.open(terminalRef);

        // Wait a frame before fitting to ensure DOM is ready
        setTimeout(() => fitAddon.fit(), 0);

        const color = (text: string, style: 'bold' | 'green' | 'cyan' | 'yellow' | 'blue' | 'gray' | 'magenta') => {
            const map = {
                bold: '\x1b[1m',
                green: '\x1b[1;32m',
                cyan: '\x1b[1;36m',
                yellow: '\x1b[1;33m',
                blue: '\x1b[1;34m',
                magenta: '\x1b[1;35m',
                gray: '\x1b[90m',
            };
            return `${map[style]}${text}\x1b[0m`;
        };

        const printWelcome = () => {
            term.writeln('');
            term.writeln(color('Muhammad Dzaky', 'cyan'));
            term.writeln(color('Multimedia Student @ Universiti Malaya', 'gray'));
            term.writeln('');
            term.writeln(`Type ${color('help', 'green')} for a list of available commands.`);
        };

        const prompt = () => {
            term.write('\r\n' + color('guest@dzaky', 'green') + ':' + color('~', 'blue') + '$ ');
        };

        printWelcome();
        prompt();

        let currentInput = '';

        term.onKey(({ key, domEvent }) => {
            const printable = !domEvent.altKey && !domEvent.ctrlKey && !domEvent.metaKey && key.length === 1;

            if (domEvent.key === 'Enter') {
                term.writeln('');
                processCommand(currentInput.trim());
                currentInput = '';
                prompt();
            } else if (domEvent.key === 'Backspace') {
                if (currentInput.length > 0) {
                    currentInput = currentInput.slice(0, -1);
                    term.write('\b \b');
                }
            } else if (domEvent.key === 'c' && domEvent.ctrlKey) {
                term.writeln('^C');
                currentInput = '';
                prompt();
            } else if (domEvent.key === 'l' && domEvent.ctrlKey) {
                term.clear();
                currentInput = '';
                printWelcome();
                prompt();
            } else if (printable) {
                currentInput += key;
                term.write(key);
            }
        });

        const processCommand = (command: string) => {
            if (!command) return;

            const printWrapped = (text: string) => {
                // Very basic word wrapping for simple texts
                const words = text.split(' ');
                let line = '';
                const width = term.cols || 80;
                for (const word of words) {
                    if (line.length + word.length + 1 > width) {
                        term.writeln(line);
                        line = word;
                    } else {
                        line = line.length > 0 ? line + ' ' + word : word;
                    }
                }
                if (line) term.writeln(line);
            };

            switch (command.toLowerCase()) {
                case 'help':
                case 'ls':
                    term.writeln('Available commands:');
                    term.writeln(`  ${color('about', 'cyan')}        - About me`);
                    term.writeln(`  ${color('projects', 'cyan')}     - View my projects`);
                    term.writeln(`  ${color('experience', 'cyan')}   - View my work experience`);
                    term.writeln(`  ${color('education', 'cyan')}    - View my educational background`);
                    term.writeln(`  ${color('achievements', 'cyan')} - View my achievements`);
                    term.writeln(`  ${color('contact', 'cyan')}      - View my contact information`);
                    term.writeln(`  ${color('cv', 'cyan')}           - View my curriculum vitae`);
                    term.writeln(`  ${color('whoami', 'cyan')}       - Display current user`);
                    term.writeln(`  ${color('clear', 'cyan')}        - Clear the terminal screen`);
                    break;
                case 'about':
                    term.writeln(color('About Me', 'yellow'));
                    term.writeln('');
                    printWrapped('I’m a self-taught front-end developer and UI designer with a strong passion for building my own projects. My philosophy revolves around simplicity and practicality, focusing on straightforward principles that deliver results. I value sticking to a clear plan and executing it reliably, with consistency being the foundation that keeps everything on track.');
                    break;
                case 'projects':
                    term.writeln(color('Projects', 'yellow'));
                    term.writeln('');
                    term.writeln(color('• UniYearbook (2025)', 'green'));
                    term.writeln('  Stack: Next.js, Pusher.JS, Supabase');
                    printWrapped('  A web application that delivers an online yearbook solution to university students. The project aims to analyze recent yearbook features to identify current trends, develop a digital yearbook for university students with proposed features, and provide a platform for students to reconnect with one another through the digital yearbook.');
                    term.writeln('  Link: https://github.com/jackdafox/uniyearbook-fyp\n');

                    term.writeln(color('• Time Tracker (2024)', 'green'));
                    term.writeln('  Stack: Next.js, Prisma, Tailwind CSS');
                    printWrapped('  Designed to help users effortlessly manage their tasks and time. It allows users to create and name tasks they wanted to track.');
                    term.writeln('  Link: https://github.com/jackdafox/time-tracker\n');

                    term.writeln(color('• Spotify Phishing Experiment (2024)', 'green'));
                    term.writeln('  Stack: Next.js, Tailwind CSS, Supabase');
                    printWrapped('  As part of the WIX3008: Multimedia Forensics and Security course, this app simulates a realistic phishing attack targeting Spotify users.');
                    term.writeln('  Link: https://github.com/jackdafox/spotify-phising-test\n');

                    term.writeln(color('• TOST (2023)', 'green'));
                    term.writeln('  Stack: Next.js, Prisma, Railway');
                    printWrapped('  A web application designed to streamline and simplify the management of restaurant operations, providing an all-in-one solution for daily tasks.');
                    term.writeln('  Link: https://github.com/ahmadfahrezi81/Tost\n');

                    term.writeln(color('• IDFEST 2023 (2023)', 'green'));
                    term.writeln('  Stack: Adobe Photoshop, Figma, Adobe Premiere Pro');
                    printWrapped('  Posters and media designs for Indonesian Festival 2023 (IDFEST 2023), a grand celebration showcasing the timeless richness of Indonesian culture.');
                    term.writeln('  Link: https://www.instagram.com/idfest2024/\n');

                    term.writeln(color('• Inventory Management System (2023)', 'green'));
                    term.writeln('  Stack: Python, Django, MySQL');
                    printWrapped('  Streamlines the process of tracking and managing inventory for small businesses or personal projects.');
                    term.writeln('  Link: https://github.com/jackdafox/Inventory-Management-System\n');

                    term.writeln(color('• PPI-UM Website (2023)', 'green'));
                    term.writeln('  Stack: WordPress, Elementor, CSS');
                    printWrapped('  The official website of PPI Universiti Malaya serves as a comprehensive platform for Indonesian students studying at Universiti Malaya.');
                    term.writeln('  Link: https://ppiunimalaya.id/');
                    break;
                case 'experience':
                    term.writeln(color('Experience', 'yellow'));
                    term.writeln('');
                    term.writeln(color('• UI/UX Intern', 'green') + ' @ PwC Malaysia (2025)');
                    term.writeln('  Link: https://www.pwc.com/my/en.html\n');
                    term.writeln(color('• Designer', 'green') + ' @ POERNAMA FEST (2024)');
                    printWrapped('  Poernama Fest celebrates Indonesian and Malaysian music, highlighting their rich cultural heritage.');
                    term.writeln('  Link: https://www.instagram.com/poernamafest/\n');
                    term.writeln(color('• Head of Design', 'green') + ' @ IDFEST (2023)');
                    printWrapped('  IDFEST 2023 is a grand showcase of the timeless richness of Indonesian culture.');
                    term.writeln('  Link: https://www.instagram.com/idfest2024/\n');
                    term.writeln(color('• Deputy Head of Media and Communication', 'green') + ' @ PPI Universiti Malaya (2022-2023)');
                    printWrapped('  An organization dedicated to fostering a meaningful and supportive community for Indonesian students pursuing their studies at UM.');
                    term.writeln('  Link: https://www.instagram.com/ppiunimalaya/');
                    break;
                case 'education':
                    term.writeln(color('Education', 'yellow'));
                    term.writeln('');
                    term.writeln(color('• Bachelor of Multimedia Computing', 'green'));
                    term.writeln('  Universiti Malaya, Malaysia (2021-2025)');
                    term.writeln('  CGPA: 3.59');
                    break;
                case 'achievements':
                    term.writeln(color('Achievements', 'yellow'));
                    term.writeln('');
                    term.writeln(color('• MakeX Robotic Competition Malaysia Champion', 'green') + ' (2019)');
                    term.writeln(color('• First Place in ICT AR Competition (KS2O)', 'green') + ' (2018)');
                    break;
                case 'contact':
                    term.writeln(color('Contact', 'yellow'));
                    term.writeln('');
                    term.writeln(`  ${color('LinkedIn', 'cyan')} : https://www.linkedin.com/in/muhammad-dzaky-892351220`);
                    term.writeln(`  ${color('GitHub', 'cyan')}   : https://github.com/jackdafox`);
                    term.writeln(`  ${color('Instagram', 'cyan')}: https://www.instagram.com/dzxky_/`);
                    break;
                case 'clear':
                    term.clear();
                    break;
                case 'whoami':
                    term.writeln('guest');
                    break;
                case 'cv':
                    term.writeln('Opening CV in a new tab...');
                    setTimeout(() => {
                        window.open(CV_LINK, '_blank');
                    }, 800);
                    break;
                default:
                    term.writeln(`command not found: ${command}`);
                    term.writeln(`Type ${color('help', 'green')} for a list of available commands.`);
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
            style={{
                width: '100%',
                height: '100%',
                overflow: 'hidden',
                padding: '20px',
                "box-sizing": 'border-box',
                "background-color": "#121212"
            }}
        />
    );
};

export default Terminal;
