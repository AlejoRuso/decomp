/** Верхний блок с заголовками СМИ, датой и временем */
export const Header = () => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #eee' }}>
    <div style={{ display: 'flex', gap: '20px' }}>
      <a href="#" style={{ fontWeight: 'bold', color: '#ff0000' }}>Сейчас в СМИ</a>
      <a href="#" style={{ color: '#0066cc' }}>в Германии</a>
      <a href="#" style={{ color: '#0066cc' }}>Рекомендуем</a>
    </div>
    <div style={{ fontSize: '14px', color: '#666' }}>
      31 июля, среда 02:32
    </div>
  </div>
);