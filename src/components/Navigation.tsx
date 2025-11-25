/** Навигационная панель со ссылками */
export const Navigation = () => (
  <nav style={{ 
    display: 'flex', 
    justifyContent: 'space-between', 
    padding: '10px 0', 
    borderBottom: '1px solid #eee',
    width: '100%'
  }}>
    <a href="#" style={{ textDecoration: 'none', color: '#0066cc', fontSize: '14px' }}>Видео</a>
    <a href="#" style={{ textDecoration: 'none', color: '#0066cc', fontSize: '14px' }}>Картинки</a>
    <a href="#" style={{ textDecoration: 'none', color: '#0066cc', fontSize: '14px' }}>Новости</a>
    <a href="#" style={{ textDecoration: 'none', color: '#0066cc', fontSize: '14px' }}>Карты</a>
    <a href="#" style={{ textDecoration: 'none', color: '#0066cc', fontSize: '14px' }}>Маркет</a>
    <a href="#" style={{ textDecoration: 'none', color: '#0066cc', fontSize: '14px' }}>Переводчик</a>
    <a href="#" style={{ textDecoration: 'none', color: '#0066cc', fontSize: '14px' }}>Эфир</a>
    <a href="#" style={{ textDecoration: 'none', color: '#0066cc', fontSize: '14px' }}>Еще</a>
  </nav>
);