# Terminal Portfolio

A sleek, interactive, and fully responsive terminal-based portfolio website built using [SolidJS](https://www.solidjs.com/) and [Xterm.js](https://xtermjs.org/).

Experience a unique way to explore my background, built directly in the browser with bash-like mechanics, complete with an interactive auto-scroll command history, customizable syntax themes, and dynamic font sizes!

## Features

- **Interactive Commands**: Navigate through my portfolio by typing out commands like `about`, `projects`, `experience`, and `education`.
- **Command History**: Just like a real terminal, use the `ArrowUp` and `ArrowDown` keys to effortlessly cycle through your previously entered commands.
- **Customizable Themes**: Type the `theme` command to instantly access and switch between 5 professionally-styled themes, powered by the [Catppuccin](https://github.com/catppuccin/catppuccin) color palettes (`mocha`, `macchiato`, `frappe`, `latte`).
- **Font Customization**: Type the `font` command to choose between monospace variations like `comic`, `system`, or standard `courier`.
- **CV Quicklink**: Run the `cv` command to instantly redirect and open my resume.
- **Classic Utilities**: Familiar UNIX commands like `clear` and `whoami` are built-in.

## Installation

To run this project locally, simply clone the repository and start the development server:

```bash
# Clone the repository
git clone https://github.com/jackdafox/terminal-portfolio.git

# Navigate into the project folder
cd terminal-portfolio

# Install the necessary dependencies
npm install

# Start the Vite development server
npm run dev
```

## Built With
- **[SolidJS](https://www.solidjs.com/)**: Reactive UI framework
- **[Xterm.js](https://xtermjs.org/)**: Full terminal emulator interface
- **[Vite](https://vitejs.dev/)**: Next-generation frontend tooling pipeline
