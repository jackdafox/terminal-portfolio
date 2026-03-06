import type { Component } from 'solid-js';
import Terminal from './components/Terminal';

const App: Component = () => {
    return (
        <div style={{ width: '100vw', height: '100vh', "background-color": "#1e1e1e" }}>
            <Terminal />
        </div>
    );
};

export default App;
