/** Поисковая строка с логотипом и кнопкой */
export const SearchBar = () => (
  <div style={{ padding: '15px 0' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5px' }}>
      <div style={{ fontWeight: 'bold', fontSize: '20px', color: '#ff0000' }}>Яндекс</div>
      <div style={{ display: 'flex', flex: 1 }}>
        <input 
          type="text" 
          style={{ 
            flex: 1, 
            padding: '8px 12px', 
            border: '2px solid #ff0000', 
            borderRight: 'none',
            borderRadius: '2px 0 0 2px',
            fontSize: '14px'
          }} 
        />
        <button style={{ 
          padding: '8px 15px', 
          backgroundColor: '#ff0000', 
          color: 'white', 
          border: 'none', 
          borderRadius: '0 2px 2px 0',
          cursor: 'pointer'
        }}>
          Найти
        </button>
      </div>
    </div>
    <div style={{ fontSize: '13px', color: '#666' }}>
      Найдется все. Например, <span style={{ color: '#666' }}>фаза луны сегодня</span>
    </div>
  </div>
);