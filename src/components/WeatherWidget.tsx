/** Виджет погоды с иконкой, температурой и прогнозом */
export const WeatherWidget = () => (
  <div style={{ 
    border: '1px solid #ddd', 
    padding: '10px', 
    borderRadius: '4px',
    flex: '1 1 200px', // Базовый размер 200px, может расти и сжиматься
    minWidth: '200px',
    maxWidth: '300px'
  }}>
    <h3 style={{ margin: '0 0 10px 0', fontSize: '16px' }}>Погода</h3>
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <div style={{ fontSize: '24px' }}>☀️</div>
      <div style={{ fontSize: '18px', fontWeight: 'bold' }}>+17°</div>
    </div>
    <div style={{ fontSize: '14px', color: '#666', marginTop: '5px' }}>
      Утром +17, днём +20
    </div>
  </div>
);