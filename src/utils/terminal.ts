import { Terminal as XTerm } from 'xterm';

export const themes: Record<string, any> = {
    default: {
        background: '#121212',
        foreground: '#e5e5e5',
        cursor: '#e5e5e5',
    },
    mocha: {
        background: '#1e1e2e',
        foreground: '#cdd6f4',
        cursor: '#f5e0dc',
        black: '#45475a',
        red: '#f38ba8',
        green: '#a6e3a1',
        yellow: '#f9e2af',
        blue: '#89b4fa',
        magenta: '#f5c2e7',
        cyan: '#94e2d5',
        white: '#bac2de',
    },
    macchiato: {
        background: '#24273a',
        foreground: '#cad3f5',
        cursor: '#f4dbd6',
        black: '#494d64',
        red: '#ed8796',
        green: '#a6da95',
        yellow: '#eed49f',
        blue: '#8aadf4',
        magenta: '#f5bde6',
        cyan: '#8bd5ca',
        white: '#b8c0e0',
    },
    frappe: {
        background: '#303446',
        foreground: '#c6d0f5',
        cursor: '#f2d5cf',
        black: '#51576d',
        red: '#e78284',
        green: '#a6d189',
        yellow: '#e5c890',
        blue: '#8caaee',
        magenta: '#f4b8e4',
        cyan: '#81c8be',
        white: '#b5bfe2',
    },
    latte: {
        background: '#eff1f5',
        foreground: '#4c4f69',
        cursor: '#dc8a78',
        black: '#bcc0cc',
        red: '#d20f39',
        green: '#40a02b',
        yellow: '#df8e1d',
        blue: '#1e66f5',
        magenta: '#ea76cb',
        cyan: '#179299',
        white: '#acb0be',
    }
};

export const fonts: Record<string, string> = {
    default: '"Fira Code", "Consolas", monospace',
    courier: '"Courier New", Courier, monospace',
    system: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    comic: '"Comic Sans MS", "Comic Sans", cursive',
};

export const color = (text: string, style: 'bold' | 'green' | 'cyan' | 'yellow' | 'blue' | 'gray' | 'magenta' | 'red') => {
    const map = {
        bold: '\x1b[1m',
        red: '\x1b[31m',
        green: '\x1b[32m',
        yellow: '\x1b[33m',
        blue: '\x1b[34m',
        magenta: '\x1b[35m',
        cyan: '\x1b[36m',
        gray: '\x1b[90m', // bright black
    };
    return `${map[style]}${text}\x1b[0m`;
};

export const printWrapped = (term: XTerm, text: string) => {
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

export const printWelcome = (term: XTerm) => {
    term.writeln('');
    term.writeln(color('Muhammad Dzaky', 'cyan'));
    term.writeln(color('Multimedia Student @ Universiti Malaya', 'gray'));
    term.writeln('');
    term.writeln(`Type ${color('help', 'green')} for a list of available commands.`);
};

export const prompt = (term: XTerm) => {
    term.write('\r\n' + color('guest@dzaky', 'green') + ':' + color('~', 'blue') + '$ ');
};

export const CV_LINK = "https://g8p7b7sjok.ufs.sh/f/Zqh06b1WVmYEZatcX3F1WVmYEdxSTCuwzgK7Br4oJXvyG5hi";

export const executeCommand = (term: XTerm, command: string) => {
    if (!command) return;

    const [cmd, ...args] = command.trim().split(' ');

    switch (cmd.toLowerCase()) {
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
            term.writeln(`  ${color('theme', 'cyan')}        - Change terminal theme (e.g., theme mocha)`);
            term.writeln(`  ${color('font', 'cyan')}         - Change font family (e.g., font comic)`);
            term.writeln(`  ${color('whoami', 'cyan')}       - Display current user`);
            term.writeln(`  ${color('clear', 'cyan')}        - Clear the terminal screen`);
            break;
        case 'theme':
            const themeName = args[0]?.toLowerCase();
            if (!themeName || !themes[themeName]) {
                term.writeln(`Usage: theme <name>`);
                term.writeln(`Available themes: ${Object.keys(themes).join(', ')}`);
            } else {
                term.options.theme = themes[themeName];
                document.body.style.backgroundColor = themes[themeName].background;
                term.writeln(`Theme successfully changed to ${themeName}.`);
            }
            break;
        case 'font':
            const fontName = args[0]?.toLowerCase();
            if (!fontName || !fonts[fontName]) {
                term.writeln(`Usage: font <name>`);
                term.writeln(`Available fonts: ${Object.keys(fonts).join(', ')}`);
            } else {
                term.options.fontFamily = fonts[fontName];
                // Force a resize to ensure AddonFit recalculates cell dimensions
                window.dispatchEvent(new Event('resize'));
                term.writeln(`Font successfully changed to ${fontName}.`);
            }
            break;
        case 'about':
            term.writeln(color('About Me', 'yellow'));
            term.writeln('');
            printWrapped(term, 'I’m a self-taught front-end developer and UI designer with a strong passion for building my own projects. My philosophy revolves around simplicity and practicality, focusing on straightforward principles that deliver results. I value sticking to a clear plan and executing it reliably, with consistency being the foundation that keeps everything on track.');
            break;
        case 'projects':
            term.writeln(color('Projects', 'yellow'));
            term.writeln('');
            term.writeln(color('• UniYearbook (2025)', 'green'));
            term.writeln('  Stack: Next.js, Pusher.JS, Supabase');
            printWrapped(term, '  A web application that delivers an online yearbook solution to university students. The project aims to analyze recent yearbook features to identify current trends, develop a digital yearbook for university students with proposed features, and provide a platform for students to reconnect with one another through the digital yearbook.');
            term.writeln('  Link: https://github.com/jackdafox/uniyearbook-fyp\n');

            term.writeln(color('• Time Tracker (2024)', 'green'));
            term.writeln('  Stack: Next.js, Prisma, Tailwind CSS');
            printWrapped(term, '  Designed to help users effortlessly manage their tasks and time. It allows users to create and name tasks they wanted to track.');
            term.writeln('  Link: https://github.com/jackdafox/time-tracker\n');

            term.writeln(color('• Spotify Phishing Experiment (2024)', 'green'));
            term.writeln('  Stack: Next.js, Tailwind CSS, Supabase');
            printWrapped(term, '  As part of the WIX3008: Multimedia Forensics and Security course, this app simulates a realistic phishing attack targeting Spotify users.');
            term.writeln('  Link: https://github.com/jackdafox/spotify-phising-test\n');

            term.writeln(color('• TOST (2023)', 'green'));
            term.writeln('  Stack: Next.js, Prisma, Railway');
            printWrapped(term, '  A web application designed to streamline and simplify the management of restaurant operations, providing an all-in-one solution for daily tasks.');
            term.writeln('  Link: https://github.com/ahmadfahrezi81/Tost\n');

            term.writeln(color('• IDFEST 2023 (2023)', 'green'));
            term.writeln('  Stack: Adobe Photoshop, Figma, Adobe Premiere Pro');
            printWrapped(term, '  Posters and media designs for Indonesian Festival 2023 (IDFEST 2023), a grand celebration showcasing the timeless richness of Indonesian culture.');
            term.writeln('  Link: https://www.instagram.com/idfest2024/\n');

            term.writeln(color('• Inventory Management System (2023)', 'green'));
            term.writeln('  Stack: Python, Django, MySQL');
            printWrapped(term, '  Streamlines the process of tracking and managing inventory for small businesses or personal projects.');
            term.writeln('  Link: https://github.com/jackdafox/Inventory-Management-System\n');

            term.writeln(color('• PPI-UM Website (2023)', 'green'));
            term.writeln('  Stack: WordPress, Elementor, CSS');
            printWrapped(term, '  The official website of PPI Universiti Malaya serves as a comprehensive platform for Indonesian students studying at Universiti Malaya.');
            term.writeln('  Link: https://ppiunimalaya.id/');
            break;
        case 'experience':
            term.writeln(color('Experience', 'yellow'));
            term.writeln('');
            term.writeln(color('• UI/UX Intern', 'green') + ' @ PwC Malaysia (2025)');
            term.writeln('  Link: https://www.pwc.com/my/en.html\n');
            term.writeln(color('• Designer', 'green') + ' @ POERNAMA FEST (2024)');
            printWrapped(term, '  Poernama Fest celebrates Indonesian and Malaysian music, highlighting their rich cultural heritage.');
            term.writeln('  Link: https://www.instagram.com/poernamafest/\n');
            term.writeln(color('• Head of Design', 'green') + ' @ IDFEST (2023)');
            printWrapped(term, '  IDFEST 2023 is a grand showcase of the timeless richness of Indonesian culture.');
            term.writeln('  Link: https://www.instagram.com/idfest2024/\n');
            term.writeln(color('• Deputy Head of Media and Communication', 'green') + ' @ PPI Universiti Malaya (2022-2023)');
            printWrapped(term, '  An organization dedicated to fostering a meaningful and supportive community for Indonesian students pursuing their studies at UM.');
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
            term.writeln(`command not found: ${cmd}`);
            term.writeln(`Type ${color('help', 'green')} for a list of available commands.`);
    }
};
