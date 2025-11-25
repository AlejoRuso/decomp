/** Блок с трансляциями и иконками в виде треугольников */
export const BroadcastWidget = () => (
  <div style={{ 
    border: '1px solid #ddd', 
    padding: '10px', 
    borderRadius: '4px',
    flex: '1 1 200px',
    minWidth: '200px',
    maxWidth: '300px'
  }}>
    <h3 style={{ margin: '0 0 10px 0', fontSize: '16px' }}>Эфир</h3>
    <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '14px' }}>
      <li style={{ padding: '5px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ color: '#0066cc' }}>▶</span>
        <a href="#" style={{ textDecoration: 'none', color: '#0066cc' }}>Управление как искусство Успех</a>
      </li>
      <li style={{ padding: '5px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ color: '#0066cc' }}>▶</span>
        <a href="#" style={{ textDecoration: 'none', color: '#0066cc' }}>Ночь. Мир в это время earthTV</a>
      </li>
      <li style={{ padding: '5px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ color: '#0066cc' }}>▶</span>
        <a href="#" style={{ textDecoration: 'none', color: '#0066cc' }}>Андрей Возн... Совершенно секретно</a>
      </li>
    </ul>
  </div>
);