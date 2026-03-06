import type { Component } from 'solid-js';
import Terminal from './components/Terminal';

const App: Component = () => {
    return (
        <div style={{
            width: '100vw',
            height: '100vh',
            "background-color": "#121212",
            margin: 0,
            padding: 0,
            display: 'flex',
            "flex-direction": 'column',
            overflow: 'hidden'
        }}>
            <Terminal />
        </div>
    );
};

export default App;
