/** Телепрограмма с временем и каналами */
export const TVProgram = () => (
  <div style={{ 
    border: '1px solid #ddd', 
    padding: '10px', 
    borderRadius: '4px',
    flex: '1 1 200px',
    minWidth: '200px',
    maxWidth: '300px'
  }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
      <h3 style={{ margin: 0, fontSize: '16px' }}>Телепрограмма</h3>
      <button style={{ 
        backgroundColor: '#0066cc', 
        color: 'white', 
        border: 'none', 
        padding: '4px 8px', 
        borderRadius: '3px',
        fontSize: '12px',
        cursor: 'pointer'
      }}>
        Эфир
      </button>
    </div>
    <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '14px' }}>
      <li style={{ padding: '3px 0' }}>02:00 ТНТ. Best ТНТ International</li>
      <li style={{ padding: '3px 0' }}>02:15 Джинглики Карусель INT</li>
      <li style={{ padding: '3px 0' }}>02:25 Наедине со всеми Первый</li>
    </ul>
  </div>
);