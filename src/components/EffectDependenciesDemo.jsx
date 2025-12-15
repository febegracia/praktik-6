import React, { useState, useEffect } from 'react';

const EffectDependenciesDemo = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [timer, setTimer] = useState(0);
  const [logs, setLogs] = useState([]);

  const addLog = (message) => {
    setLogs(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  // Semua effect tetap sama
  useEffect(() => addLog('Effect tanpa dependencies dijalankan'));
  useEffect(() => {
    addLog('Effect dengan [] dijalankan (mount)');
    return () => addLog('Cleanup effect [] (unmount)');
  }, []);
  useEffect(() => {
    addLog(`Effect [count] dijalankan, count: ${count}`);
    return () => addLog('Cleanup effect [count] sebelumnya');
  }, [count]);
  useEffect(() => {
    if (name) addLog(`Effect [name] dijalankan, name: "${name}"`);
  }, [name]);
  useEffect(() => {
    addLog(`Effect [count, name] dijalankan, count: ${count}, name: "${name}"`);
  }, [count, name]);
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    addLog('Event listener resize dipasang');
    window.addEventListener('resize', handleResize);
    return () => {
      addLog('Event listener resize dibersihkan');
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  useEffect(() => {
    addLog('Timer dimulai');
    const interval = setInterval(() => setTimer(prev => prev + 1), 1000);
    return () => {
      addLog('Timer dihentikan');
      clearInterval(interval);
    };
  }, []);

  const resetLogs = () => setLogs([]);

  return (
    <div className="dependencies-demo">
      <h2>Demo Effect Dependencies</h2>

      <div
        className="controls"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '90px',
          marginBottom: '20px',
          padding: '20px',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          border: '1px solid #dee2e6',
          flexWrap: 'wrap'
        }}
      >
        {/* Count Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-start' }}>
          <div style={{ fontWeight: 'bold', fontSize: '16px' }}>Count: {count}</div>
          <button 
            onClick={() => setCount(prev => prev + 1)} 
            className="btn btn-primary"
            style={{ 
              padding: '8px 43px', 
              fontSize: '14px'
            }}
          >
            +1 Count
          </button>
        </div>

        {/* Name Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-start' }}>
          <div style={{ fontWeight: 'bold', fontSize: '16px' }}>Name:</div>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ketik nama..."
            style={{ 
              width: '150px', 
              padding: '8px 12px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              fontSize: '14px'
            }}
          />
        </div>

        {/* Window Width */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <span style={{fontSize: '16px' }}>Window Width:</span>
          <span style={{ fontSize: '16px' }}>{windowWidth}px</span>
        </div>

        {/* Timer */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <span style={{fontSize: '16px' }}>Timer:</span>
          <span style={{ fontSize: '16px' }}>{timer}s</span>
        </div>

        {/* Reset Button */}
        <button 
          onClick={resetLogs} 
          className="btn btn-secondary"
          style={{ 
            padding: '15px 40px', 
            fontSize: '14px',
            fontWeight: 'normal'
          }}
        >
          Reset Logs
        </button>
      </div>

      <div className="explanation">
        <h3>Penjelasan Dependencies:</h3>
        <ul>
          <li><strong>No dependencies</strong> – Run setelah setiap render</li>
          <li><strong>[]</strong> – Run sekali setelah mount</li>
          <li><strong>[count]</strong> – Run ketika count berubah</li>
          <li><strong>[name]</strong> – Run ketika name berubah</li>
          <li><strong>[count, name]</strong> – Run ketika count ATAU name berubah</li>
        </ul>
      </div>

      <div className="logs-container">
        <h3>Effect Execution Logs:</h3>
        <div className="logs">
          {logs.slice(-10).map((log, index) => (
            <div key={index} className="log-entry">
              {log}
            </div>
          ))}
        </div>
        {logs.length === 0 && <p>Belum ada logs...</p>}
        <p className="log-count">Total logs: {logs.length}</p>
      </div>
    </div>
  );
};

export default EffectDependenciesDemo;