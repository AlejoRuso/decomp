/** Блок с популярными разделами */
export const VisitedWidget = () => (
  <div style={{ 
    border: '1px solid #ddd', 
    padding: '10px', 
    borderRadius: '4px',
    flex: '1 1 200px',
    minWidth: '200px',
    maxWidth: '300px'
  }}>
    <h3 style={{ margin: '0 0 10px 0', fontSize: '16px' }}>Посещаемое</h3>
    <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '14px' }}>
      <li style={{ padding: '3px 0' }}>Недвижимость — о сталинках</li>
      <li style={{ padding: '3px 0' }}>Маркет — люстры и светильники</li>
      <li style={{ padding: '3px 0' }}>Авто.ру — привод 4x4 до 500 000</li>
    </ul>
  </div>
);